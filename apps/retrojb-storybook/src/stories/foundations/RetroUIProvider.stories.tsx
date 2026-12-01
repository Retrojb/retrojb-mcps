import {
  InteractiveCard,
  Link,
  RetroUIProvider,
  type ILinkComponentProps,
} from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

const navigate = fn();

/*
 * Stands in for a router's link: it handles the click itself, as a router
 * does, instead of letting the browser load the page. In an app this is the
 * adapter around `react-router`'s `Link` or TanStack Router's.
 */
const DemoRouterLink = ({ href, onClick, ...props }: ILinkComponentProps) => (
  <a
    {...props}
    href={href}
    onClick={(event) => {
      onClick?.(event);
      event.preventDefault();
      navigate(href);
    }}
  />
);

const meta = {
  title: "Foundations/RetroUIProvider",
  component: RetroUIProvider,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: { linkComponent: DemoRouterLink, children: null },
} satisfies Meta<typeof RetroUIProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Registers the router's link once. Every in-app `Link` and link-mode
 * `InteractiveCard` below it then navigates on the client: click either one and
 * the Actions panel logs the path. Without the provider both render a plain
 * `<a>` and the browser loads the page.
 */
export const Primary: Story = {
  render: (args) => (
    <RetroUIProvider {...args}>
      <div className="flex max-w-md flex-col gap-(--space-4)">
        <Link href="/gardens/12">Back to the garden</Link>
        <InteractiveCard href="/gardens/12/beds/3" title="Raised bed 3">
          Tomatoes and basil, planted in May.
        </InteractiveCard>
      </div>
    </RetroUIProvider>
  ),
};

/**
 * Only an in-app path goes through the router. A URL with a scheme, `external`,
 * a `target` other than `_self`, `download` and a bare `#fragment` keep a plain
 * `<a>`, because a router cannot navigate to them. Click each and compare: only
 * the first logs a path.
 */
export const WhatBypassesTheRouter: Story = {
  render: (args) => (
    <RetroUIProvider {...args}>
      <ul className="flex flex-col gap-(--space-2)">
        <li>
          <Link href="/in-app">In-app path: routed</Link>
        </li>
        <li>
          <Link href="https://example.com">Absolute URL: plain anchor</Link>
        </li>
        <li>
          <Link href="/report.pdf" download>
            Download: plain anchor
          </Link>
        </li>
        <li>
          <Link href="#top">Fragment: plain anchor</Link>
        </li>
      </ul>
    </RetroUIProvider>
  ),
};
