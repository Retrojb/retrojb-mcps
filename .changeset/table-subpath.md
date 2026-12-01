---
"@retrojb/ui": minor
"@retrojb/docs": patch
"@retrojb/retrojb-storybook": patch
---

Move `Table` to the `@retrojb/ui/table` subpath, and make
`@tanstack/react-table` an optional peer dependency.

`Table` is the only component that imports TanStack. Exported from the package
root, it made every consumer resolve `@tanstack/react-table`, including apps
that only render a `Button` and have no data tables.

Breaking: `Table`, `TableHead`, `TableBody`, `TableRow`, `TableHeaderCell`,
`TableCell`, `TableFoot`, `TableEmpty` and the `ITable*Props` types are no
longer exported from `@retrojb/ui`. Change the import:

```tsx
// before
import { Table } from "@retrojb/ui";
// after
import { Table } from "@retrojb/ui/table";
```

`tableStyle` and `TableVariants` are still exported from the root, because they
need nothing from TanStack. Install `@tanstack/react-table` only if you import
`@retrojb/ui/table`.
