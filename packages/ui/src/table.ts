/**
 * `@retrojb/ui/table`: `Table`, its parts and its types.
 *
 * ```tsx
 * import { Table } from "@retrojb/ui/table";
 * import { tableFeatures, useTable } from "@tanstack/react-table";
 * ```
 *
 * WHY A SUBPATH AND NOT THE MAIN BARREL
 *
 * `Table` is the only component that imports `@tanstack/react-table`, which is
 * an optional peer dependency. Exported from the root, it would make a bundler,
 * Node or a type checker resolve that package for an app that only renders a
 * `Button` and never installed it. On this subpath the dependency is needed
 * only by apps that import it.
 *
 * `tableStyle` and `TableVariants` are also exported from the root, because
 * they use nothing from TanStack.
 */
export * from "./components/data";
