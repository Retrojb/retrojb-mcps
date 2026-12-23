export {
  Button,
  buttonStyle,
  type IButtonBaseProps,
  type IButtonChildrenProps,
  type IButtonIconOnlyProps,
  type IButtonProps,
  type IButtonTextProps,
  type ButtonVariants,
} from "./components/actions/Button";

/*
 * DropdownMenu — a button that opens a menu of actions (APG Menu Button).
 * Menu is the same list shown on its own. Items: MenuItem (an action, or a
 * link with href), MenuCheckboxItem, MenuRadioGroup with MenuRadioItem,
 * MenuGroup and MenuSeparator. For a form value use ComboBox instead.
 */
export {
  DropdownMenu,
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  menuStyles,
  type IDropdownMenuProps,
  type IMenuCheckboxItemProps,
  type IMenuGroupProps,
  type IMenuItemBaseProps,
  type IMenuItemProps,
  type IMenuProps,
  type IMenuRadioGroupProps,
  type IMenuRadioItemProps,
  type IMenuSeparatorProps,
  type MenuVariants,
} from "./components/actions/dropdownMenu";

/*
 * FAB — a floating action button pinned to a corner of the viewport or of a
 * positioned parent. Three modes from the props: an action; a toggle with
 * aria-pressed when `pressed` or `defaultPressed` is set (Favorite); a menu
 * button when given menu items as children, built on DropdownMenu. `label` and
 * `icon` are required; `label` is the name in every mode.
 */
export {
  FAB,
  fabStyles,
  type FABVariants,
  type IFABBaseProps,
  type IFABButtonProps,
  type IFABMenuProps,
  type IFABProps,
} from "./components/actions/FAB";

/*
 * RetroUIProvider: app-wide settings. Register the router's link component
 * here and `Link` and link-mode `InteractiveCard` navigate on the client.
 */
export {
  RetroUIProvider,
  type ILinkComponentProps,
  type IRetroUIProviderProps,
  type LinkComponent,
} from "./components/foundations/retroUiProvider";

export {
  Link,
  linkStyle,
  type ILinkProps,
  type LinkVariants,
} from "./components/navigation/Link";

export {
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  tabGroupStyles,
  type ITabGroupProps,
  type ITabListProps,
  type ITabPanelProps,
  type ITabProps,
  type TabActivation,
  type TabGroupVariants,
} from "./components/navigation/TabGroup";

/*
 * AppHeader — the bar across the top of an app: logo, centre links and a user
 * section. `logo` is required.
 *
 * Below `collapseBelow` (default `md`), or always with `variant="compact"`,
 * the centre links are hidden and a menu button shows instead, so pair it with
 * a `SideNav` holding the same links. The menu button renders only when
 * `onMenuClick` is passed.
 */
export {
  AppHeader,
  AppHeaderNavItem,
  appHeaderStyles,
  type AppHeaderVariants,
  type IAppHeaderNavItemProps,
  type IAppHeaderProps,
} from "./components/navigation/appHeader";

/*
 * SideNav — sections of links in a drawer that the AppHeader's menu button
 * opens, pinned beside the content from `pinnedFrom` up. `label` is required.
 *
 * Its `id` goes on the drawer, so pass the same value to the AppHeader's
 * `menuControls`. The children render twice (pinned and drawer), so keep ids
 * out of them.
 */
export {
  SideNav,
  SideNavItem,
  SideNavSection,
  sideNavStyles,
  type ISideNavCollapsibleSectionProps,
  type ISideNavItemProps,
  type ISideNavProps,
  type ISideNavSectionBaseProps,
  type ISideNavSectionProps,
  type ISideNavStaticSectionProps,
  type SideNavVariants,
} from "./components/navigation/sideNav";

/*
 * Field — a label, helper text and error message wired to one form control by
 * generated ids.
 *
 * `children` is a function: it receives `id`, `aria-describedby`,
 * `aria-invalid` and `required`, and you spread them onto your control. Field
 * does not style the control. `Input` is a Field around a styled `<input>`.
 */
export {
  Field,
  fieldStyles,
  type FieldVariants,
  type IFieldControlProps,
  type IFieldProps,
} from "./components/forms/Field";

export {
  Input,
  inputStyle,
  type IInputBaseProps,
  type IInputFieldProps,
  type IInputProps,
  type ITextAreaProps,
  type InputVariants,
} from "./components/forms/Input";

export {
  Checkbox,
  checkboxStyles,
  type CheckboxVariants,
  type ICheckboxProps,
} from "./components/forms/Checkbox";

export {
  CheckboxGroup,
  checkboxGroupStyles,
  type CheckboxGroupVariants,
  type ICheckboxGroupOption,
  type ICheckboxGroupProps,
} from "./components/forms/CheckboxGroup";

export {
  Toggle,
  toggleStyles,
  type IToggleProps,
  type ToggleVariants,
} from "./components/forms/Toggle";

export {
  SegmentedControl,
  segmentedControlStyles,
  type ISegmentedControlOption,
  type ISegmentedControlProps,
  type SegmentedControlVariants,
} from "./components/forms/SegmentedControl";

export {
  Radio,
  radioStyles,
  type IRadioProps,
  type RadioVariants,
} from "./components/forms/Radio";

export {
  RadioGroup,
  radioGroupStyles,
  type IRadioGroupOption,
  type IRadioGroupProps,
  type RadioGroupVariants,
} from "./components/forms/RadioGroup";

export {
  ComboBox,
  comboBoxStyle,
  type ComboBoxVariants,
  type IComboBoxOptionState,
  type IComboBoxProps,
} from "./components/forms/ComboBox";

export { SearchBox, type ISearchBoxProps } from "./components/forms/SearchBox";

/*
 * NumberInput — a labelled number field with step buttons (APG Spinbutton).
 *
 * `label` is required. Increase sits above the field and decrease below it;
 * `layout="inline"` puts them either side. `onValueChange` fires on a step,
 * on Enter and on blur with a `number`, or `null` for an empty field.
 */
export {
  NumberInput,
  numberInputStyles,
  type INumberInputProps,
  type NumberInputVariants,
} from "./components/forms/numberInput";

/*
 * Rating — the user rates something: stars (default) or thumbs up / down.
 *
 * `label` is required. Stars report a number, thumbs `"up"` or `"down"`, and
 * both report `null` when the choice is pressed again to clear it. To show a
 * rating rather than take one, use `Score`.
 */
export {
  Rating,
  ratingStyles,
  type IRatingBaseProps,
  type IRatingProps,
  type IRatingStarsProps,
  type IRatingThumbsProps,
  type RatingVariants,
  type ThumbsValue,
} from "./components/forms/rating";

/*
 * AvatarEditor — an avatar that opens a menu to upload, replace or remove a
 * photo, with a crop-and-zoom dialog before saving.
 *
 * `onImageChange` receives the cropped square as a `File`, or `null` on
 * remove; uploading it is the app's job. Controlled with `src`, uncontrolled
 * with `defaultSrc`.
 */
export {
  AvatarEditor,
  avatarEditorStyles,
  type AvatarEditorVariants,
  type IAvatarEditorMessages,
  type IAvatarEditorProps,
} from "./components/forms/avatarEditor";

/*
 * Slider — one value, or a `[low, high]` range with `range`. `label` is
 * required. `formatValue` sets the readout and `aria-valuetext`, such as
 * degrees for a 0-360 rotation.
 */
export {
  Slider,
  sliderStyles,
  type ISliderBaseProps,
  type ISliderProps,
  type ISliderRangeProps,
  type ISliderSingleProps,
  type SliderVariants,
} from "./components/forms/slider";

export {
  useComboBox,
  DEFAULT_LABELS as COMBOBOX_DEFAULT_LABELS,
  DEFAULT_MAX_RESULTS as COMBOBOX_DEFAULT_MAX_RESULTS,
  type ComboBoxAutocomplete,
  type ComboBoxBlurBehaviour,
  type ComboBoxOptionProps,
  type IComboBoxLabels,
  type IUseComboBoxOptions,
  type IUseComboBoxResult,
} from "./hooks/useComboBox";

export { useControllableState } from "./hooks/useControllableState";

export {
  comboBoxFilter,
  highlightSegments,
  type ComboBoxFilter,
  type IComboBoxMatch,
  type IHighlightSegment,
  type IMatchRange,
} from "./lib/filter";

/*
 * Table is not exported here. It imports `@tanstack/react-table`, an optional
 * peer dependency, and a root export would make every consumer of `Button`
 * resolve it. Import the component and its parts from `@retrojb/ui/table`.
 *
 * `tableStyle` stays here because it needs nothing from TanStack: it styles a
 * static table, or one you render yourself.
 */
export { tableStyle, type TableVariants } from "./components/data/Table/styles";

export {
  InlineAlert,
  inlineAlertStyles,
  type IInlineAlertProps,
  type InlineAlertLiveness,
  type InlineAlertVariants,
} from "./components/alerts/inlineAlert";

export {
  ToastAlert,
  ToastRegion,
  toastAlertStyles,
  toastRegionStyles,
  type IToastAlertProps,
  type IToastRegionProps,
  type ToastAlertVariants,
  type ToastRegionVariants,
} from "./components/alerts/toastAlert";

export {
  BrowserAlert,
  browserAlertStyles,
  type IBrowserAlertProps,
  type BrowserAlertVariants,
} from "./components/alerts/browserAlert";

export { ALERT_TONE_LABELS, type AlertTone } from "./components/alerts/tone";

export {
  ProgressBar,
  progressBarStyles,
  type IProgressBarProps,
  type IProgressBarValue,
  type ProgressBarVariants,
} from "./components/alerts/progressBar";

export {
  Icon,
  iconStyles,
  type IIconDecorativeProps,
  type IIconLabelledProps,
  type IIconProps,
  type IconTone,
  type IconVariants,
} from "./components/content/icon";

/*
 * Tag — a short, non-interactive label that categorises an item or states its
 * status.
 *
 * Renders a plain `<span>`: no role, no tab stop, no handlers. `Chip` is the
 * interactive sibling for filters and toggles; reach for it when the label can
 * be pressed. There is no `warning` tone because the palette has no `--warning`
 * token.
 */
export {
  Tag,
  tagStyles,
  type ITagProps,
  type TagVariants,
} from "./components/content/tag";

/*
 * Avatar — a picture or initials for a person, team or account, in a round or
 * square frame.
 *
 * `name` is required: it is the accessible name and the source of the
 * initials. A missing or broken picture falls back to the initials. Set
 * `decorative` when the name is already written beside it.
 */
export {
  Avatar,
  avatarStyles,
  type AvatarVariants,
  type IAvatarProps,
} from "./components/content/avatar";

/*
 * Chip — a small toggle button for filter-style selection.
 *
 * Renders one `<button type="button">` with `aria-pressed`, and a check icon
 * when selected so the state is not colour alone. `Tag` is the static sibling:
 * use it for a label that cannot be pressed. There is no `onRemove` (a
 * removable chip is a different contract) and no `ChipGroup`; wrap a set of
 * chips in a `role="group"` with an accessible name. `selected` and
 * `onSelectedChange` control it, `defaultSelected` leaves the state to the chip.
 */
export {
  Chip,
  chipStyles,
  type ChipVariants,
  type IChipProps,
} from "./components/content/chip";

export {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  GraphicCard,
  InteractiveCard,
  cardStyles,
  type CardElement,
  type CardHeadingLevel,
  type CardVariants,
  type ICardBodyProps,
  type ICardFooterProps,
  type ICardHeaderProps,
  type ICardProps,
  type ICardTitleProps,
  type IGraphicCardProps,
  type IInteractiveCardButtonProps,
  type IInteractiveCardElevationProps,
  type IInteractiveCardLinkProps,
  type IInteractiveCardProps,
} from "./components/containers/card/index";

export {
  DynamicContainer,
  dynamicContainerStyles,
  type DynamicContainerElement,
  type DynamicContainerVariants,
  type IDynamicContainerProps,
} from "./components/containers/dynamicContainer";

/*
 * Drawer — a panel that slides in from the start or end edge over a scrim, built
 * on the native `<dialog>` and its `showModal()` focus trap, Escape-to-close and
 * top layer.
 *
 * Name it with exactly one of `title` (a visible heading, preferred) or
 * `aria-label`. Drive it with `open` / `onOpenChange`, or `defaultOpen` alone to
 * let it own the state; `onOpenChange(false)` fires on every close path. The
 * close is animated: the component holds the exit transition before the element
 * leaves the top layer, and drops it under reduced motion.
 */
export {
  Drawer,
  drawerStyles,
  type DrawerVariants,
  type IDrawerProps,
} from "./components/containers/drawer";

/*
 * Accordion — headings that each show or hide a panel (APG Accordion pattern).
 *
 * `type` is `multiple` (default) or `single`; `value` is an array of open item
 * values in both modes. `AccordionItem` needs `value` and `title`.
 */
export {
  Accordion,
  AccordionItem,
  accordionStyles,
  type AccordionHeadingLevel,
  type AccordionType,
  type AccordionVariants,
  type IAccordionItemProps,
  type IAccordionProps,
} from "./components/containers/accordion";

/*
 * Modal — a centered dialog over a scrim for capturing a small amount of input,
 * such as a login or sign-up form, built on the native `<dialog>` and its
 * `showModal()` focus trap, Escape-to-close and top layer.
 *
 * Name it with exactly one of `title` (a visible heading, preferred) or
 * `aria-label`. Drive it with `open` / `onOpenChange`, or `defaultOpen` alone to
 * let it own the state; `onOpenChange(false)` fires on every close path. Use
 * `Drawer` for an edge panel and `BrowserAlert` for a confirmation; this is for
 * a short form. The close is animated, and drops to an instant close under
 * reduced motion.
 */
export {
  Modal,
  modalStyles,
  type IModalProps,
  type ModalVariants,
} from "./components/containers/modal";

/*
 * Foundations: the page grid. `PageGrid` is the root layout, `GridItem` places
 * a region on it. Both are server components.
 */
export {
  GRID_BREAKPOINTS,
  GridItem,
  PageGrid,
  gridItemPlacement,
  gridItemStyles,
  pageGridStyles,
  type GridBreakpoint,
  type GridItemElement,
  type GridItemVariants,
  type GridResponsive,
  type GridSpan,
  type IGridItemProps,
  type IPageGridProps,
  type PageGridElement,
  type PageGridVariants,
} from "./components/foundations/pageGrid";

/*
 * Typography — five headings and the body components, on the semantic type
 * roles.
 *
 * `Strong` and `Emphasis` are inline: a `<strong>` for importance and an `<em>`
 * for stress inside running text, which is what MDX renders `**x**` and `*x*`
 * as. They set only weight and slant and inherit everything else. They carry
 * meaning, so use them for that and not for looks, and put a meaning that
 * matters in the words too.
 */
export {
  Code,
  CodeBlock,
  CodeSnippet,
  Emphasis,
  List,
  ListItem,
  PageHeading,
  Paragraph,
  ProductHeading,
  Reference,
  SectionHeading,
  Strong,
  SubHeading,
  TitleHeading,
  codeBlockStyles,
  codeSnippetStyles,
  codeStyles,
  emphasisStyles,
  listItemStyles,
  listStyles,
  pageHeadingStyles,
  paragraphStyles,
  productHeadingStyles,
  referenceStyles,
  sectionHeadingStyles,
  strongStyles,
  subHeadingStyles,
  titleHeadingStyles,
  type CodeSentiment,
  type CodeSnippetVariants,
  type HeadingLevel,
  type HeadingSize,
  type HeadingVariants,
  type ICodeBlockProps,
  type ICodeProps,
  type ICodeSnippetProps,
  type ICodeToken,
  type IEmphasisProps,
  type IHeadingProps,
  type IListItemProps,
  type IListProps,
  type IPageHeadingProps,
  type IParagraphProps,
  type IProductHeadingProps,
  type IReferenceProps,
  type ISectionHeadingProps,
  type IStrongProps,
  type ISubHeadingProps,
  type ITitleHeadingProps,
  type ListVariants,
  type PageHeadingVariants,
  type ParagraphVariants,
  type ProductHeadingVariants,
  type ReferenceVariants,
  type SectionHeadingVariants,
  type SubHeadingVariants,
  type TitleHeadingVariants,
} from "./components/typography/index";
// Re-exported so consumers compose class names with the same conflict-resolution
// rules the components use, rather than a second, differently-configured copy.
export { cn, cx, tv, type VariantProps } from "./lib/tv";
// The semantic type roles; `text-${role}` is the utility for each. See the
// typography section of `packages/tokens/src/base.css`.
export { TYPE_ROLES, type TypeRole } from "./lib/tv";
// The elevation roles (`shadow-${role}`) and bevels (`inset-shadow-${bevel}`).
// See the elevation and bevel sections of `packages/tokens/src/base.css`.
export { BEVELS, SHADOW_ROLES, type Bevel, type ShadowRole } from "./lib/tv";

/*
 * Skeleton — placeholder shapes (rect, circle, text lines) with a diagonal
 * sheen while content loads. Wrap them in a SkeletonGroup, which sets
 * aria-busy and announces "Loading"; a Skeleton on its own is aria-hidden.
 */
export {
  Skeleton,
  SkeletonGroup,
  skeletonStyles,
  type ISkeletonGroupProps,
  type ISkeletonProps,
  type SkeletonVariants,
} from "./components/alerts/skeleton";

/*
 * Banner — a full-width site notice with a heading and body, sticky above a
 * sticky `AppHeader`. Below `md` the body collapses under the heading. Tone
 * defaults to `info`; `live` announces it when it appears; `open` /
 * `onOpenChange` control the close button.
 */
export {
  Banner,
  bannerStyles,
  type BannerLiveness,
  type BannerVariants,
  type IBannerProps,
} from "./components/alerts/banner";

/*
 * KeyInfo — a coloured marker and its label: a map or chart legend key, a
 * labelled metric, or a presence status. `label` is required; the marker is
 * decorative. Put legend keys in a KeyInfoList, which needs a label too.
 */
export {
  KeyInfo,
  KeyInfoList,
  keyInfoStyles,
  type IKeyInfoListProps,
  type IKeyInfoProps,
  type KeyInfoColor,
  type KeyInfoTone,
  type KeyInfoVariants,
} from "./components/content/keyInfo";

/*
 * Tooltip — a short hint shown beside its trigger on hover or keyboard focus,
 * with a nubbin pointing at it.
 *
 * `children` is one focusable element; Tooltip adds `aria-describedby` to it
 * (`aria-labelledby` with `relationship="label"`). Neutral by default; `tone`
 * adds a coloured edge, an icon and a spoken tone word. Shown in the top layer
 * with the popover API, and flips when the preferred side has no room.
 */
export {
  Tooltip,
  tooltipStyles,
  type ITooltipProps,
  type TooltipPlacement,
  type TooltipVariants,
} from "./components/content/tooltip";

/*
 * Score — a read-only score out of five stars, with partial stars, the number
 * and an optional count. For input, use `Rating`.
 */
export {
  Score,
  scoreStyles,
  type IScoreProps,
  type ScoreVariants,
} from "./components/content/score";

/*
 * PresenceIndicator — a coloured dot and a required label: online (green),
 * offline (red) or viewing (blue). The label carries the state.
 */
export {
  PresenceIndicator,
  presenceIndicatorStyles,
  type IPresenceIndicatorProps,
  type PresenceIndicatorVariants,
  type PresenceStatus,
} from "./components/content/presenceIndicator";

/*
 * FileUpload — a labelled file picker, as a button or a drop zone, that checks
 * accept, maxSize and maxFiles and hands the files to the app through
 * onFilesChange. It does not upload. FileUrlInput takes a link to a file
 * instead. `label` is required on both.
 */
export {
  FileUpload,
  FileUrlInput,
  fileUploadStyles,
  formatBytes,
  matchesAccept,
  validateFiles,
  validateFileUrl,
  type FileRejectionReason,
  type FileUploadVariants,
  type FileUrlRejectionReason,
  type IFileRejection,
  type IFileStatus,
  type IFileUploadMessages,
  type IFileUploadProps,
  type IFileUrlInputProps,
} from "./components/forms/fileUpload";
