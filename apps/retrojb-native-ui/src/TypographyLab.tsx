import {
  Code,
  CodeBlock,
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
} from "@retrojb/ui-native";
import { type ReactElement } from "react";
import { View } from "react-native";

/**
 * Every native typography component once, so one screenshot shows whether the
 * shared recipes draw the same hierarchy on a phone: the five headings, running
 * text with inline `Strong`, `Emphasis` and `Code`, a list of each kind, a
 * quotation and a code block.
 */
export const TypographyLab = (): ReactElement => (
  <View className="gap-4">
    <View className="gap-2">
      <ProductHeading>ProductHeading</ProductHeading>
      <PageHeading>PageHeading</PageHeading>
      <SectionHeading>SectionHeading</SectionHeading>
      <SubHeading>SubHeading</SubHeading>
      <TitleHeading>TitleHeading</TitleHeading>
    </View>

    <Paragraph>
      Running text with <Strong>strong</Strong>, <Emphasis>emphasis</Emphasis>{" "}
      and inline <Code>code</Code> inside it, which a long line wraps around.
    </Paragraph>

    <View className="gap-2">
      <List>
        <ListItem>An unordered item</ListItem>
        <ListItem>
          A second item with a nested list
          <List size="sm">
            <ListItem>Nested one</ListItem>
            <ListItem>Nested two</ListItem>
          </List>
        </ListItem>
      </List>
      <List ordered>
        <ListItem>First</ListItem>
        <ListItem>Second</ListItem>
        <ListItem>Third</ListItem>
      </List>
    </View>

    <Reference attribution="Ada Lovelace" work="Notes on the Analytical Engine">
      The engine might compose elaborate and scientific pieces of music.
    </Reference>

    <CodeBlock label="Example">
      {
        "const answer = tv({ base: 'text-body-md' }); // scrolls sideways when long"
      }
    </CodeBlock>
  </View>
);
