/*
 * Reads every component spec, and works out where each component's docs live
 * in this Storybook.
 *
 * Both are collected at build time with `import.meta.glob`, so adding a
 * `<Name>Spec.yaml` adds the component to the catalog with no edit here. The
 * spec is the source for everything a card shows; the story file is read only
 * for its `title`, which is what Storybook builds the page id from.
 */
import { parseSpec, type IComponentSpec } from "../docSpec";

const SPEC_SOURCES = import.meta.glob<string>(
  "../../../../../packages/ui/src/components/**/*Spec.yaml",
  { query: "?raw", import: "default", eager: true },
);

const STORY_SOURCES = import.meta.glob<string>(
  "../../stories/**/*.stories.tsx",
  {
    query: "?raw",
    import: "default",
    eager: true,
  },
);

/** The part of a repo-relative story path that the glob keys share. */
const STORIES_ROOT = "apps/retrojb-storybook/src/";

interface ICatalogEntry {
  readonly spec: IComponentSpec;
  /**
   * A Storybook `?path=` for the component's docs page, or its first story
   * when it has no docs page. `undefined` when it has no story at all.
   */
  readonly path: string | undefined;
  /**
   * The component's React Native build, from the spec's `native` section:
   * `shipped` or `planned`, or `undefined` when nobody has looked at it yet
   * (the spec has no `native` section). `not-applicable` is kept as it is.
   */
  readonly native: string | undefined;
}

/*
 * Storybook's id rule: lower case, every run of other characters one dash, no
 * dash at either end. "Typography/Body/Code" becomes "typography-body-code".
 */
const toId = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/*
 * Storybook names a story from its export by splitting the camel case, so
 * `RootLayoutTemplate` is the story "Root Layout Template".
 */
const storyNameFromExport = (name: string): string =>
  name.replace(/([a-z0-9])([A-Z])/g, "$1 $2");

const pathFor = (spec: IComponentSpec): string | undefined => {
  const storyPath = spec.files.story;
  if (storyPath == null || !storyPath.startsWith(STORIES_ROOT))
    return undefined;

  const source = STORY_SOURCES[`../../${storyPath.slice(STORIES_ROOT.length)}`];
  if (source === undefined) return undefined;

  const title = /\btitle:\s*["'`]([^"'`]+)["'`]/.exec(source)?.[1];
  if (title === undefined) return undefined;
  const titleId = toId(title);

  const hasDocsPage =
    spec.files.storybookDocComponent != null ||
    /\btags:\s*\[[^\]]*["'`]autodocs["'`]/.test(source);
  if (hasDocsPage) return `/docs/${titleId}--documentation`;

  const firstStory = /export\s+const\s+([A-Z]\w*)\s*:/.exec(source)?.[1];
  return firstStory === undefined
    ? undefined
    : `/story/${titleId}--${toId(storyNameFromExport(firstStory))}`;
};

/** Every spec, with where to find its docs, sorted by name. */
const CATALOG: readonly ICatalogEntry[] = Object.values(SPEC_SOURCES)
  .map((source) => {
    const spec = parseSpec(source);
    return {
      spec,
      path: pathFor(spec),
      native: spec.native?.status,
    };
  })
  .sort((a, b) => a.spec.name.localeCompare(b.spec.name));

export { CATALOG };
export type { ICatalogEntry };
