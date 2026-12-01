import { Link, RetroUIProvider, type ILinkComponentProps } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

const meta = {
  title: "Navigation/Link",
  component: Link,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: "foo",
  },
};

const navigate = fn();

/*
 * Stands in for a router's link: it handles the click itself, as a router
 * does, instead of letting the browser load the page.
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

/**
 * Inside a `RetroUIProvider` with a `linkComponent`, an in-app path renders
 * through the router, so a click navigates on the client. Click the first link
 * and the Actions panel logs `navigate("/gardens/12")`. The others keep a plain
 * `<a>`: a URL with a scheme, `external`, and a bare `#fragment` are not the
 * router's to handle.
 */
export const RoutedLinks: Story = {
  args: { children: "Back to the garden", href: "/gardens/12" },
  render: (args) => (
    <RetroUIProvider linkComponent={DemoRouterLink}>
      <ul className="flex flex-col gap-(--space-2)">
        <li>
          <Link {...args} />
        </li>
        <li>
          <Link href="https://example.com" external>
            Example site
          </Link>
        </li>
        <li>
          <Link href="mailto:hello@example.com">Email us</Link>
        </li>
        <li>
          <Link href="#top">Back to top</Link>
        </li>
      </ul>
    </RetroUIProvider>
  ),
};
