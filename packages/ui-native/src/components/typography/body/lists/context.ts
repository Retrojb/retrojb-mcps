import { createContext } from "react";

/** What a `List` tells each `ListItem` it renders. Internal. */
interface IListItemContext {
  /** The glyph for this item: a bullet, or its number and a full stop. */
  readonly marker: string;
  /** The text classes the list's recipe puts on text, which a `View` cannot hold. */
  readonly textClassName: string;
}

const ListItemContext = createContext<IListItemContext | null>(null);

export { ListItemContext };
export type { IListItemContext };
