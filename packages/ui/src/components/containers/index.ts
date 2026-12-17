/*
 * Containers: cards, modal, drawer, accordion and the container-query wrapper.
 *
 * A category entry point: it re-exports what the package root exports from this
 * group, so the group can be imported (or given a subpath) on its own. Add a
 * component here when you add it to `src/index.ts`.
 */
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
} from "./card";

export {
  DynamicContainer,
  dynamicContainerStyles,
  type DynamicContainerElement,
  type DynamicContainerVariants,
  type IDynamicContainerProps,
} from "./dynamicContainer";

export {
  Drawer,
  drawerStyles,
  type DrawerVariants,
  type IDrawerProps,
} from "./drawer";

export {
  Modal,
  modalStyles,
  type IModalProps,
  type ModalVariants,
} from "./modal";

export {
  Accordion,
  AccordionItem,
  accordionStyles,
  type AccordionHeadingLevel,
  type AccordionType,
  type AccordionVariants,
  type IAccordionItemProps,
  type IAccordionProps,
} from "./accordion";
