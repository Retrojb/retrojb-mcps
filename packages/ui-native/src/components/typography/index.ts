/*
 * The native typography group, in the same layout as
 * `packages/ui/src/components/typography`. `CodeSnippet` is not here yet: it
 * needs a clipboard module, which is a native dependency to decide on.
 */
export {
  PageHeading,
  type INativePageHeadingProps,
} from "./headings/pageHeading";
export {
  ProductHeading,
  type INativeProductHeadingProps,
} from "./headings/productHeading";
export {
  SectionHeading,
  type INativeSectionHeadingProps,
} from "./headings/sectionHeading";
export { SubHeading, type INativeSubHeadingProps } from "./headings/subHeading";
export {
  TitleHeading,
  type INativeTitleHeadingProps,
} from "./headings/titleHeading";
export type { INativeHeadingProps } from "./headings/types";
export {
  Code,
  CodeBlock,
  type INativeCodeBlockProps,
  type INativeCodeProps,
} from "./body/code";
export { Emphasis, type INativeEmphasisProps } from "./body/emphasis";
export {
  List,
  ListItem,
  type INativeListItemProps,
  type INativeListProps,
} from "./body/lists";
export { Paragraph, type INativeParagraphProps } from "./body/paragraph";
export { Reference, type INativeReferenceProps } from "./body/reference";
export { Strong, type INativeStrongProps } from "./body/strong";
