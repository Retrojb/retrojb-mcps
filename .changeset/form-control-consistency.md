---
"@retrojb/ui": minor
"@retrojb/retrojb-storybook": patch
---

Make the form controls consistent.

- Add `Field`, a label, helper text and error message wired to one control by
  generated ids. Its `children` is a function that receives `id`,
  `aria-describedby`, `aria-invalid` and `required` to spread onto the control.
  `Field`, `fieldStyles`, `IFieldProps`, `IFieldControlProps` and
  `FieldVariants` are exported. `Input` now renders a `Field`.
- `Input` gains `onValueChange(value)`, called after `onChange`.
- `form` is forwarded to the controls inside `ComboBox`, `CheckboxGroup`,
  `RadioGroup` and `SegmentedControl`. `SegmentedControl` gains `required`.
- `Input`, `ComboBox`, `Checkbox`, `Radio`, `Toggle` and `SegmentedControl` show
  the browser's own validation with the danger border through `:user-invalid`.
  `aria-invalid` still follows `error` only.
- `BrowserAlert` gains `onOpenChange(open)`, matching `Modal` and `Drawer`.
  `onClose` is deprecated and still called; pass one of the two.
- `CheckboxGroup`, `ComboBox`, `SearchBox` and the other labelled controls share
  one internal id hook, so a `description` of `false` no longer adds an empty
  paragraph to `aria-describedby` on `Input`, `ComboBox` and `SearchBox`.
