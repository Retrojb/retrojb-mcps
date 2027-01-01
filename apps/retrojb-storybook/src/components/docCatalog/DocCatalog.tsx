import { DocsContext, Unstyled } from "@storybook/addon-docs/blocks";
import {
  Accordion,
  AccordionItem,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  InteractiveCard,
  Tag,
  type CardHeadingLevel,
} from "@retrojb/ui";
import {
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  useContext,
} from "react";
import { NAVIGATE_URL } from "storybook/internal/core-events";

import { DocParagraph } from "../docParagraph";
import { STATUS_TONE } from "../docSpec";
import { CATALOG, type ICatalogEntry } from "./catalog";
import { CATEGORIES, SUBCATEGORIES, type ICategoryCopy } from "./categories";

const capitalize = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1);

/*
 * The first sentence of the spec description, as the card's one-line use
 * case. The rest of the description, usually the caveat, is on the
 * component's own page.
 */
const firstSentence = (text: string): string => {
  const trimmed = text.trim();
  const end = /[.!?](\s|$)/.exec(trimmed);
  return end === null ? trimmed : trimmed.slice(0, end.index + 1);
};

/** Auto-fill columns at least 18rem wide, one column on a narrow screen. */
const GRID =
  "m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-(--space-4) p-0";

interface IDocCatalogTagsProps {
  readonly entry: ICatalogEntry;
}

/**
 * The spec facts a card shows: status, spec version, complexity, the version
 * it shipped in, whether it has been checked against Figma, and whether it
 * has a React Native counterpart.
 */
const DocCatalogTags = ({ entry }: IDocCatalogTagsProps): ReactElement => {
  const { spec } = entry;
  const since = spec.versioning?.introducedIn;
  const figma = spec.figma?.syncedWith;

  return (
    <ul
      aria-label="Facts"
      className="m-0 flex list-none flex-wrap gap-(--space-2) p-0"
    >
      <li>
        <Tag text={spec.status} tone={STATUS_TONE[spec.status] ?? "neutral"} />
      </li>
      <li>
        <Tag text={`Spec v${String(spec.specVersion ?? 1)}`} />
      </li>
      <li>
        <Tag text={spec.complexity} tone="info" />
      </li>
      {since === undefined ? null : (
        <li>
          <Tag text={`Since ${since}`} />
        </li>
      )}
      <li>
        <Tag
          text={figma == null ? "Not in Figma" : "Synced with Figma"}
          tone={figma == null ? "neutral" : "info"}
        />
      </li>
      {entry.native === undefined ||
      entry.native === "not-applicable" ? null : (
        <li>
          <Tag
            text={
              entry.native === "shipped"
                ? "React Native"
                : "React Native planned"
            }
            tone={entry.native === "shipped" ? "info" : "neutral"}
          />
        </li>
      )}
    </ul>
  );
};

interface IDocCatalogCardProps {
  readonly entry: ICatalogEntry;
  /** The heading level of the card title. */
  readonly headingLevel: CardHeadingLevel;
}

/**
 * One component on the catalog page: its name, the spec facts as tags, and
 * the first sentence of its description. A link to its docs page when it has
 * one; a plain card when it has no story yet.
 */
const DocCatalogCard = ({
  entry,
  headingLevel,
}: IDocCatalogCardProps): ReactElement => {
  const context = useContext(DocsContext);
  const { spec, path } = entry;
  const body = (
    <div className="flex flex-col gap-(--space-3)">
      <DocCatalogTags entry={entry} />
      <span className="text-body-sm text-foreground-muted">
        {firstSentence(spec.description)}
      </span>
    </div>
  );

  if (path === undefined) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle level={headingLevel}>{spec.name}</CardTitle>
        </CardHeader>
        <CardBody>{body}</CardBody>
      </Card>
    );
  }

  /*
   * The docs frame is an iframe, so a plain link would load the whole
   * Storybook inside it. A plain click asks the manager to navigate instead,
   * as Storybook's own MDX links do. The `href` stays a real address, so a
   * modified click or "open in new tab" still works.
   */
  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    if (
      event.button !== 0 ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    ) {
      return;
    }
    event.preventDefault();
    context.channel.emit(NAVIGATE_URL, `?path=${path}`);
  };

  /*
   * The catalog sits on the docs page's base surface, so the card is lifted to
   * `raised-2` and changes to the `control-hover` shadow on hover. These are
   * `InteractiveCard`'s defaults, stated here because the catalog is the
   * reference demonstration of them.
   */
  return (
    <InteractiveCard
      elevation="raised-2"
      hoverElevation="control-hover"
      className="h-full"
      href={`./?path=${path}`}
      target="_top"
      onClick={handleClick}
      title={spec.name}
      headingLevel={headingLevel}
    >
      {body}
    </InteractiveCard>
  );
};

interface IDocCatalogGridProps {
  readonly entries: readonly ICatalogEntry[];
  readonly headingLevel: CardHeadingLevel;
}

/** A list of cards, one per component. */
const DocCatalogGrid = ({
  entries,
  headingLevel,
}: IDocCatalogGridProps): ReactElement => (
  <ul className={GRID}>
    {entries.map((entry) => (
      <li key={entry.spec.name} className="min-w-0">
        <DocCatalogCard entry={entry} headingLevel={headingLevel} />
      </li>
    ))}
  </ul>
);

interface IDocCatalogIntroProps {
  readonly copy: ICategoryCopy | undefined;
  readonly entries: readonly ICatalogEntry[];
}

/** The category's use case, its definition, and the components in it. */
const DocCatalogIntro = ({
  copy,
  entries,
}: IDocCatalogIntroProps): ReactElement => (
  // A block, not a flex column, so the paragraphs' own margins collapse
  // instead of adding to a gap.
  <div>
    {copy === undefined ? null : (
      <>
        <DocParagraph>{copy.summary}</DocParagraph>
        <DocParagraph>{copy.definition}</DocParagraph>
      </>
    )}
    <DocParagraph tone="muted">
      Includes {entries.map((entry) => entry.spec.name).join(", ")}.
    </DocParagraph>
  </div>
);

/**
 * Groups entries by a key, keeping first-seen order. A tiny `Object.groupBy`,
 * which the preview's TypeScript target does not include.
 */
const groupBy = (
  entries: readonly ICatalogEntry[],
  key: (entry: ICatalogEntry) => string,
): Map<string, ICatalogEntry[]> => {
  const groups = new Map<string, ICatalogEntry[]>();
  for (const entry of entries) {
    const k = key(entry);
    const group = groups.get(k);
    if (group === undefined) groups.set(k, [entry]);
    else group.push(entry);
  }
  return groups;
};

interface IDocCatalogSectionProps {
  readonly category: string;
  readonly entries: readonly ICatalogEntry[];
}

/** One category's panel: its intro and its cards, by subcategory if it has them. */
const DocCatalogSection = ({
  category,
  entries,
}: IDocCatalogSectionProps): ReactNode => {
  const bySubcategory = groupBy(entries, (e) => e.spec.subcategory ?? "");
  const copy = new Map(CATEGORIES).get(category);

  if (bySubcategory.size === 1 && bySubcategory.has("")) {
    return (
      <div className="flex flex-col gap-(--space-4)">
        <DocCatalogIntro copy={copy} entries={entries} />
        <DocCatalogGrid entries={entries} headingLevel={3} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-(--space-6)">
      {copy === undefined ? null : (
        <div>
          <DocParagraph>{copy.summary}</DocParagraph>
          <DocParagraph>{copy.definition}</DocParagraph>
        </div>
      )}
      {[...bySubcategory].map(([subcategory, group]) => {
        const subCopy = SUBCATEGORIES[`${category}/${subcategory}`];
        return (
          <section key={subcategory} className="flex flex-col gap-(--space-4)">
            <h3 className="m-0 text-heading-sm text-foreground">
              {subCopy?.title ?? capitalize(subcategory || "Other")}
            </h3>
            <DocCatalogIntro copy={subCopy} entries={group} />
            <DocCatalogGrid entries={group} headingLevel={4} />
          </section>
        );
      })}
    </div>
  );
};

/**
 * Every component in `@retrojb/ui`, one collapsible section per category,
 * each component a card built from its spec.
 *
 * ```mdx
 * <DocCatalog />
 * ```
 *
 * Adding a spec adds its card; nothing here is edited per component. The
 * category descriptions are in `./categories.ts`. All sections start open, so
 * the browser's find-in-page sees every card; a closed panel is `hidden`.
 */
const DocCatalog = (): ReactElement => {
  const order = CATEGORIES.map(([category]) => category);
  const byCategory = groupBy(CATALOG, (e) => e.spec.category);
  const categories = [
    ...order.filter((c) => byCategory.has(c)),
    ...[...byCategory.keys()].filter((c) => !order.includes(c)).sort(),
  ];
  const titles = new Map(CATEGORIES.map(([c, copy]) => [c, copy.title]));

  return (
    <Unstyled>
      <Accordion
        type="multiple"
        defaultValue={categories}
        headingLevel={2}
        panelsAsRegions={false}
      >
        {categories.map((category) => (
          <AccordionItem
            key={category}
            value={category}
            title={titles.get(category) ?? capitalize(category)}
            triggerClassName="text-heading-md"
            panelClassName="pt-(--space-2) pb-(--space-6)"
          >
            <DocCatalogSection
              category={category}
              entries={byCategory.get(category) ?? []}
            />
          </AccordionItem>
        ))}
      </Accordion>
    </Unstyled>
  );
};

export { DocCatalog, DocCatalogCard, DocCatalogTags };
export type { IDocCatalogCardProps, IDocCatalogTagsProps };
