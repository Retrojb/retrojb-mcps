---
"@retrojb/ui": minor
"@retrojb/retrojb-storybook": patch
---

`Button` takes `children`, icons and a `loading` state, and `Link` and
`InteractiveCard` can navigate through a router.

**Button**

- `children` is the label when `text` is absent. Pass one of them, not both.
- `startIcon` and `endIcon` take a Lucide icon and draw it decoratively.
- `iconOnly` draws a square button around `startIcon`. The type requires
  `aria-label`, so an unnamed icon button does not compile.
- `loading` sets `aria-busy`, disables the button, hides the label at the same
  width and draws a spinner. `loadingLabel` (default `(loading)`) is appended to
  the accessible name.

`IButtonProps` is now a union of `IButtonTextProps`, `IButtonChildrenProps` and
`IButtonIconOnlyProps`, so an `interface` can no longer `extend` it. Existing
`<Button text="..." />` calls compile unchanged.

**Router integration**

Add `RetroUIProvider` once and register the router's link component. Every
in-app `Link` and link-mode `InteractiveCard` then renders through it, so a
click navigates on the client instead of reloading the page:

```tsx
const AppLink = ({ href, ...props }: ILinkComponentProps) => (
  <RouterLink to={href} {...props} />
);

<RetroUIProvider linkComponent={AppLink}>{children}</RetroUIProvider>;
```

A URL with a scheme, a bare `#fragment`, `external`, a `target` other than
`_self` and `download` keep a plain `<a>`. Without the provider nothing changes.
