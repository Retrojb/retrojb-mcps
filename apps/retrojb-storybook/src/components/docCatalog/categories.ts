/*
 * The words for each category on the "Component Categorizations" page: what
 * the category is for, and what puts a component in it. Everything else on
 * the page comes from the specs, so this is the one part written by hand.
 *
 * Keyed by the spec `category` (the folder under `packages/ui/src/components`)
 * and listed in page order. A spec whose category is missing here still shows,
 * under its folder name with no description, so a new category is visible on
 * the page before anyone writes its entry. Add one when you add a category.
 */

interface ICategoryCopy {
  /** The section title. */
  readonly title: string;
  /** What the category is for: its high-level use case. */
  readonly summary: string;
  /** What makes a component belong here rather than somewhere else. */
  readonly definition: string;
}

const CATEGORIES: ReadonlyArray<readonly [string, ICategoryCopy]> = [
  [
    "actions",
    {
      title: "Actions",
      summary:
        "Controls that run a command on the current page: saving, submitting, opening a dialog.",
      definition:
        "An action does something; it does not take the user anywhere. A control that goes to another page belongs in Navigation.",
    },
  ],
  [
    "alerts",
    {
      title: "Alerts",
      summary:
        "Messages about the state of the system: a result, a warning, an error, or progress.",
      definition:
        "An alert reports something rather than being the content the user came for. Each one is a different level of interruption, from a note in the page to a dialog that blocks it.",
    },
  ],
  [
    "containers",
    {
      title: "Containers",
      summary:
        "Surfaces that group and frame other content: cards, panels, drawers, dialogs and accordions.",
      definition:
        "A container owns the surface, the edge, the elevation and the layout, and carries no meaning of its own. What goes inside it is the caller's.",
    },
  ],
  [
    "content",
    {
      title: "Content",
      summary:
        "Small pieces of content that stand for something: an icon, an avatar, a tag or a chip.",
      definition:
        "A content component carries meaning in a compact form, and usually sits inside another component rather than on its own.",
    },
  ],
  [
    "data",
    {
      title: "Data",
      summary:
        "Components that show many records of the same shape, with sorting, selection and paging.",
      definition:
        "A data component lays out structured records so the user can scan and compare them.",
    },
  ],
  [
    "forms",
    {
      title: "Forms",
      summary:
        "Controls that collect input: text, choices, toggles and search, with their labels, help text and errors.",
      definition:
        "A form component holds a value the user sets. Each one has a visible label, reports its own errors, and submits with a native form.",
    },
  ],
  [
    "navigation",
    {
      title: "Navigation",
      summary:
        "Components that move the user between pages, or between views of one page: links, tabs, the app header and the side navigation.",
      definition:
        "A navigation component goes somewhere. Running a command on the current page is an action.",
    },
  ],
  [
    "typography",
    {
      title: "Typography",
      summary:
        "Text components that apply the type roles: headings, paragraphs, lists, code and inline emphasis.",
      definition:
        "A typography component renders text with the right element and the right type role, so the document outline and the look agree.",
    },
  ],
  [
    "foundations",
    {
      title: "Foundations",
      summary:
        "Layout and app-wide setup that other components build on: the page grid and the provider.",
      definition:
        "A foundation renders little or nothing you can see. It sets the structure or configuration every page shares.",
    },
  ],
];

/**
 * Second-level groups, keyed by `category/subcategory`. Same rule as above: a
 * missing entry still renders, under the folder name.
 */
const SUBCATEGORIES: Readonly<Record<string, ICategoryCopy>> = {
  "typography/body": {
    title: "Body",
    summary:
      "Running and inline text: paragraphs, lists, code, emphasis and references.",
    definition: "A body component sets text inside the page's content.",
  },
  "typography/headings": {
    title: "Headings",
    summary:
      "One component per heading role. Each takes the outline level separately from its look.",
    definition:
      "A heading component names a section, so it is the page's outline as well as its type.",
  },
};

export { CATEGORIES, SUBCATEGORIES };
export type { ICategoryCopy };
