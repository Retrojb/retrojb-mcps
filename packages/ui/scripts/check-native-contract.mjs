/**
 * The native contract: fails when a component's native counterpart can drift
 * from the web one without anyone choosing it.
 *
 * Run with `npm run check:native-contract`, after `npm run build` here and in
 * `@retrojb/ui-core`, because it imports the built recipes. For every spec with
 * `native.status: shipped` it checks that:
 *
 *   1. The files in `native.files` exist, and the native component is exported
 *      from `@retrojb/ui-native`.
 *   2. The core recipe (`@retrojb/ui-core`), the web recipe (this package's
 *      `styles.ts`) and the spec's `api.variants` agree on every variant name,
 *      its values and its default, and on the slot names.
 *   3. A variant that adds no class in the core recipe is explained in
 *      `native.api.differences`, so a prop that does nothing on a phone is
 *      written down. A core variant listed as `omitted` has to be left out of the
 *      native props type with `Omit`.
 *   4. The core recipe holds no class that only a browser understands.
 *   5. The native files import the core package, and import nothing from the
 *      web components of `@retrojb/ui`.
 *
 * Specs with no `native` section are counted, not failed: the section is added
 * as each component gets looked at.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { REPO_ROOT, loadSpecs } from "./component-specs.mjs";

const errors = [];
const fail = (path, message) => errors.push(`${path}: ${message}`);

/*
 * Classes that mean nothing outside a browser, or that React Native cannot
 * honour. Kept in step with `UNSUPPORTED_*` and `WEB_ONLY_*` in
 * `packages/ui-native/scripts/audit-classes.mjs`, plus the ones the typography
 * move found: `text-pretty`, `wrap-break-word`, `marker:`, `list-*`, `max-w-prose`.
 */
const WEB_VARIANTS =
  /^(hover|focus|focus-visible|focus-within|visited|marker|before|after|placeholder|print|screen|motion-reduce|forced-colors|contrast-more|starting|backdrop|group-hover|peer-[a-z]+)$/;
const WEB_UTILITY =
  /^(cursor|select|whitespace|wrap|break|transition|duration|ease|will-change|outline|appearance|box-decoration|list|columns|float|clear|backdrop|space-[xy]|divide|ring)(-|$)|^(text-(pretty|balance|wrap|nowrap)|max-w-prose|overflow-[xy]-.+|box-border|truncate)$/;
const isWebOnly = (token) => {
  if (token.startsWith("[&")) return true;
  const parts = token.split(":");
  const utility = parts.pop() ?? "";
  return parts.some((p) => WEB_VARIANTS.test(p)) || WEB_UTILITY.test(utility);
};

/** Every class string a tv recipe was defined with. */
const classesOf = (recipe) => {
  const out = [];
  const walk = (value) => {
    if (typeof value === "string") out.push(...value.split(/\s+/));
    else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === "object")
      Object.values(value).forEach(walk);
  };
  walk(recipe.base);
  walk(recipe.slots);
  walk(recipe.variants);
  walk(recipe.compoundVariants);
  return out.filter(Boolean);
};

/** `{ name: { values: [...], default } }` with boolean variants as true/false. */
const shape = (recipe) => {
  const out = {};
  for (const [name, byValue] of Object.entries(recipe.variants ?? {}).sort(
    ([a], [b]) => a.localeCompare(b),
  )) {
    const keys = Object.keys(byValue);
    const boolean = keys.every((k) => k === "true" || k === "false");
    out[name] = {
      values: (boolean ? ["true", "false"] : keys).sort(),
      default:
        recipe.defaultVariants?.[name] === undefined
          ? undefined
          : String(recipe.defaultVariants[name]),
    };
  }
  return out;
};
/**
 * The spec lists a variant under `api.variants`, or under `api.props` when it
 * is also a discriminant of the props type (`Button`'s `iconOnly`). Both carry
 * `values`, so both count. A prop under `props` counts only when the recipe has
 * a variant of that name (`level` has values too and is not a variant).
 */
const shapeOfSpec = (api, variantNames) =>
  Object.fromEntries(
    Object.entries({ ...api?.props, ...api?.variants })
      .filter(
        ([name, v]) =>
          v.values !== undefined &&
          (variantNames.includes(name) || name in (api?.variants ?? {})),
      )
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, v]) => [
        name,
        {
          values: v.values.map(String).sort(),
          default: v.default === undefined ? undefined : String(v.default),
        },
      ]),
  );
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/**
 * The spec's variants against the recipe's: the same names and values, and the
 * same default wherever both name one. A component may set a default the
 * recipe leaves open (`InteractiveCard` takes `elevation: raised-2`), and a
 * spec that records none for a variant the recipe defaults is not wrong.
 */
const specMatchesRecipe = (recipeShape, specShape) => {
  const names = Object.keys(recipeShape);
  if (!same(names, Object.keys(specShape))) return false;
  return names.every((name) => {
    const a = recipeShape[name];
    const b = specShape[name];
    return (
      (same(a.values, b.values) ||
        // A boolean variant the spec lists as `[true]` has `false` implied.
        (same(a.values, ["false", "true"]) &&
          b.values.every((v) => v === "true" || v === "false"))) &&
      (a.default === undefined ||
        b.default === undefined ||
        a.default === b.default)
    );
  });
};

/**
 * True when no class is added by any value of this variant, directly or through
 * a compound variant that names it (`Skeleton`'s `size` only sizes a circle).
 */
const addsNoClass = (name, recipe) =>
  Object.values(recipe.variants[name]).every(
    (v) => classesOf({ base: v }).length === 0,
  ) && !(recipe.compoundVariants ?? []).some((compound) => name in compound);

const read = (repoPath) => readFileSync(resolve(REPO_ROOT, repoPath), "utf8");

/** Text of `@retrojb/ui-native`'s entry point and every barrel it re-exports. */
const nativeExports = (() => {
  const seen = new Set();
  const visit = (file) => {
    if (seen.has(file) || !existsSync(file)) return "";
    seen.add(file);
    const source = readFileSync(file, "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\/\/.*$/gm, "");
    let text = source;
    for (const m of source.matchAll(/from\s+["'](\.[^"']*)["']/g)) {
      const target = resolve(dirname(file), m[1]);
      for (const candidate of [
        `${target}.ts`,
        `${target}.tsx`,
        resolve(target, "index.ts"),
      ]) {
        if (existsSync(candidate)) text += "\n" + visit(candidate);
      }
    }
    return text;
  };
  return visit(resolve(REPO_ROOT, "packages/ui-native/src/index.ts"));
})();

const importFrom = (repoPath) =>
  import(pathToFileURL(resolve(REPO_ROOT, repoPath)).href);
const core = await import("@retrojb/ui-core");

let checked = 0;
let withoutNative = 0;
const specs = await loadSpecs();

for (const spec of specs) {
  if (spec.error || !spec.data) continue;
  const { name, native } = spec.data;
  if (!native) {
    withoutNative += 1;
    continue;
  }
  if (native.status !== "shipped") continue;
  checked += 1;

  // 1. Files and exports.
  for (const [key, path] of Object.entries(native.files ?? {})) {
    if (path !== null && !existsSync(resolve(REPO_ROOT, path))) {
      fail(
        spec.path,
        `native.files.${key} points at ${path}, which does not exist`,
      );
    }
  }
  if (!new RegExp(`\\b${name}\\b`).test(nativeExports)) {
    fail(
      spec.path,
      `native.status is shipped but ${name} is not exported from @retrojb/ui-native`,
    );
  }

  // 2 to 4 compare the shared recipe. A component whose styling is independent
  // (a system-drawn menu, say) has none, so they are skipped.
  const independent = native.independence?.styling === "independent";
  if (!independent) {
    if (!native.recipe || !native.files?.core) {
      fail(
        spec.path,
        "native.recipe and native.files.core are required unless independence.styling is independent",
      );
      continue;
    }
    // 2. Core, web and spec agree.
    const coreRecipe = core[native.recipe];
    if (typeof coreRecipe !== "function") {
      fail(spec.path, `@retrojb/ui-core does not export ${native.recipe}`);
      continue;
    }
    const webStyles = (native.files.webStyles ?? spec.data.files.styles)
      .replace("/src/", "/dist/")
      .replace(/\.ts$/, ".js");
    let webRecipe;
    try {
      webRecipe = (await importFrom(webStyles))[native.recipe];
    } catch {
      fail(spec.path, `cannot import ${webStyles}; run npm run build first`);
      continue;
    }
    if (typeof webRecipe !== "function") {
      fail(spec.path, `${webStyles} does not export ${native.recipe}`);
      continue;
    }
    const computed = spec.data.api?.computedVariants ?? [];
    const withoutComputed = (value) =>
      Object.fromEntries(
        Object.entries(value).filter(([name]) => !computed.includes(name)),
      );
    for (const name of computed) {
      if (!(name in (coreRecipe.variants ?? {}))) {
        fail(
          spec.path,
          `api.computedVariants lists "${name}", which is not a recipe variant`,
        );
      }
    }
    const coreShape = shape(coreRecipe);
    const webShape = shape(webRecipe);
    const specShape = shapeOfSpec(
      spec.data.api,
      Object.keys(coreRecipe.variants ?? {}),
    );
    if (!same(coreShape, webShape)) {
      fail(
        spec.path,
        `core and web recipes differ in variants or defaults.\n    core: ${JSON.stringify(coreShape)}\n    web:  ${JSON.stringify(webShape)}`,
      );
    }
    if (!specMatchesRecipe(withoutComputed(coreShape), specShape)) {
      fail(
        spec.path,
        `api.variants does not match the recipe.\n    recipe: ${JSON.stringify(coreShape)}\n    spec:   ${JSON.stringify(specShape)}`,
      );
    }
    // The web may add slots of its own (`Banner`'s `title`); it may not lack one.
    const webSlots = Object.keys(webRecipe.slots ?? {});
    const missing = Object.keys(coreRecipe.slots ?? {}).filter(
      (slot) => !webSlots.includes(slot),
    );
    if (missing.length > 0) {
      fail(spec.path, `the web recipe lacks core slots: ${missing.join(", ")}`);
    }

    // 3. A variant with no class in core is written down.
    const explained = new Map(
      (native.api?.differences ?? []).map((d) => [d.prop, d.kind]),
    );
    for (const variant of Object.keys(coreRecipe.variants ?? {})) {
      if (computed.includes(variant)) continue;
      if (
        addsNoClass(variant, coreRecipe) &&
        !["no-effect", "different", "omitted"].includes(explained.get(variant))
      ) {
        fail(
          spec.path,
          `variant "${variant}" adds no class in the core recipe, so native.api.differences must list it as no-effect or different`,
        );
      }
      const kind = explained.get(variant);
      if (kind === "added") {
        fail(
          spec.path,
          `"${variant}" is a core variant, so it cannot be added`,
        );
      }
      // A core variant the native component does not take has to be left out of
      // its props type on purpose, not by omission.
      if (
        kind === "omitted" &&
        !new RegExp(`Omit<[^>]*["']${variant}["']`).test(
          read(native.files.types),
        )
      ) {
        fail(
          spec.path,
          `"${variant}" is listed as omitted, but ${native.files.types} does not Omit it`,
        );
      }
    }

    // 4. No browser-only class in core.
    const bad = [...new Set(classesOf(coreRecipe).filter(isWebOnly))];
    if (bad.length > 0) {
      fail(
        spec.path,
        `the core recipe holds browser-only classes: ${bad.join(" ")}. Move them to the web styles.ts`,
      );
    }
  }

  // 5. Native files use the core, not the web components.
  const nativeSource = [
    native.files.component,
    native.files.styles,
    native.files.types,
  ]
    .filter(Boolean)
    .map(read)
    .join("\n");
  if (!independent && !nativeSource.includes("@retrojb/ui-core")) {
    fail(spec.path, "the native files do not import @retrojb/ui-core");
  }
  if (/@retrojb\/ui(?!-)(?!\/hooks)["/]/.test(nativeSource)) {
    fail(
      spec.path,
      "the native files import @retrojb/ui; use @retrojb/ui-core, or the hooks subpath",
    );
  }
}

if (errors.length > 0) {
  console.error(`check:native-contract failed:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(
  `check:native-contract ok: ${checked} shipped native component(s) match their recipe and spec; ${withoutNative} spec(s) have no native section yet.`,
);
