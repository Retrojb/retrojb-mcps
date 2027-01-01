---
name: storybook
description: Storybook story to ensure consistency across component stories
---

For general storybook knowledge, follow the provided llm docs
`references/storybook-llm.md`.

## Story Structure

```tsx
import { $COMPONENT } from "@retrojb/ui";

const meta = {
  title: "$CATEGORY/$COMPONENT",
  component: $COMPONENT,
  parameters: {
    layout: "centered",
  },
  // No `autodocs` tag when the component has a docs page (`$COMPONENT.mdx`);
  // Storybook cannot index both.
  argTypes: {},
} satisfies Meta<typeof $COMPONENT>;

export default meta;
type Story = StoryObj<typeof meta>;
```

### Component docs page

Copy `apps/retrojb-storybook/templates/Component.mdx` to
`apps/retrojb-storybook/src/stories/$CATEGORY/$COMPONENT.mdx` and follow the
header comment in the template. How the page gets its content is in
`../../../project-docs/references/STORYBOOK_DOCS.md`.

### Accessibility Documentation.

Extract and synthesis the accessibility comments in the components `style.ts`
files. Create in
`apps/retrojb-storybook/src/stories/$CATEGORY/accessibilityDocs`

```
import { Meta } from "@storybook/addon-docs/blocks";

<Meta title="$CATEGORY/$COMPONENT/Accessibility" />

# $COMPONENT Accessibility

## WCAG Standard and Expectations

### Colors

### Aria

```

### React Native documentation

For a component with a `native` section in its spec, create
`apps/retrojb-storybook/src/stories/$CATEGORY/nativeDocs/$COMPONENTNative.mdx`:

```mdx
import { Meta } from "@storybook/addon-docs/blocks";
import specSource from "../../../../../../packages/ui/src/components/$CATEGORY/$COMPONENT/$COMPONENTSpec.yaml?raw";
import { DocDeviceShot } from "../../../components/docDeviceShot";
import { DocSpecNative, parseSpec } from "../../../components/docSpec";
import light from "./assets/$COMPONENT-light.png";
import dark from "./assets/$COMPONENT-dark.png";

export const spec = parseSpec(specSource);

<Meta title="$CATEGORY/$COMPONENT/React Native" />

# $COMPONENT on React Native

## On a device

<DocDeviceShot light={light} dark={dark} description="What the screen shows" />

## How it is built

<DocSpecNative spec={spec} />
```

Then link it from `$COMPONENT.mdx`, under the accessibility link, and set
`native.files.storybookDoc` in the spec to the page's path. A spec with a
`native` section is `specVersion: 2`. The catalog card then shows a "React
Native" tag.

The screenshots are static. After any styling change to the component (its core
recipe, its native component or styles, the tokens, or its lab section), retake
them with the iOS simulator booted:

```bash
npm run doc-shots -w @retrojb/retrojb-native-ui -- $COMPONENT
```

Add the component to `SHOTS` in `apps/retrojb-native-ui/scripts/doc-shots.mjs`
first if it is not there. Look at both images before finishing. Full details are
in `../../../project-docs/references/STORYBOOK_DOCS.md`.
