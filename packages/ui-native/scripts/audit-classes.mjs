// Lists the classes the shared recipes emit that React Native cannot be assumed
// to honour, so a person reviews them before a native component ships.
//
// This is a static audit, not a Uniwind run: nothing here compiles the classes
// the way Metro does. The categories are:
//
//   unsupported  Named as unsupported in Uniwind's "Supported classNames" page
//                (https://docs.uniwind.dev/class-names, read 2026-12-23).
//   web-only     Meaningless without a browser (cursor, user-select, CSS
//                transitions, forced-colors, `outline` for focus rings). Not
//                listed by Uniwind, so whether it is ignored or warned about is
//                unverified.
//   css-var      The `utility-(--token)` form. Needs the token to resolve
//                through Uniwind's CSS variable support. Unverified.
//   plain        Everything else. Expected to work; not proven.
//
// Usage: node scripts/audit-classes.mjs [--json]
import process from "node:process";

import { collectClasses } from "./collect-classes.mjs";

const UNSUPPORTED_VARIANTS = new Set([
  "hover",
  "visited",
  "before",
  "after",
  "placeholder",
  "print",
  "screen",
]);
const UNSUPPORTED_UTILITY = /^(float|clear|columns|break|backdrop)-/;
const WEB_ONLY_VARIANTS = new Set([
  "focus-visible",
  "motion-reduce",
  "forced-colors",
  "contrast-more",
]);
const WEB_ONLY_UTILITY =
  /^(cursor|select|whitespace|wrap|transition|duration|ease|will-change|outline|box-border|appearance)-|^text-(pretty|balance|wrap|nowrap)$/;
const CSS_VAR = /\(--[a-z0-9-]+\)/;

// Variants are everything before the last `:`, so `disabled:hover:shadow-none`
// is judged on `hover`, not only on its first segment.
const classify = (token) => {
  const parts = token.split(":");
  const utility = parts.pop() ?? "";
  if (
    parts.some((v) => UNSUPPORTED_VARIANTS.has(v)) ||
    UNSUPPORTED_UTILITY.test(utility)
  )
    return "unsupported";
  if (
    parts.some((v) => WEB_ONLY_VARIANTS.has(v)) ||
    WEB_ONLY_UTILITY.test(utility)
  )
    return "web-only";
  if (CSS_VAR.test(utility)) return "css-var";
  return "plain";
};

const report = {};
for (const [name, { combinations, classes }] of Object.entries(
  collectClasses(),
)) {
  const groups = { unsupported: [], "web-only": [], "css-var": [], plain: [] };
  for (const t of classes) groups[classify(t)].push(t);
  report[name] = { combinations, distinct: classes.length, groups };
}

if (process.argv.includes("--json")) {
  console.log(JSON.stringify(report, null, 2));
} else {
  for (const [name, r] of Object.entries(report)) {
    console.log(
      `\n${name}: ${r.distinct} distinct classes over ${r.combinations} variant combinations`,
    );
    for (const [group, list] of Object.entries(r.groups)) {
      console.log(
        `  ${group} (${list.length})${list.length ? ": " + list.join(" ") : ""}`,
      );
    }
  }
}
