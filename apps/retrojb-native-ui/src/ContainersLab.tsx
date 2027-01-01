import {
  Accordion,
  AccordionItem,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  DynamicContainer,
  Drawer,
  GraphicCard,
  InteractiveCard,
  Modal,
  Paragraph,
} from "@retrojb/ui-native";
import { useState, type ReactElement } from "react";
import { ScrollView, Text, View } from "react-native";

/**
 * `EXPO_PUBLIC_CONTAINERS_PART` picks what shows, since the simulator cannot be
 * scrolled from a script: `a` is the accordion and `DynamicContainer`, `b` the
 * plain and graphic cards, `d` the interactive ones, `e` the sheets (EXPO_PUBLIC_SHEET=drawer or modal
 * presents one at start, since the simulator cannot be tapped), `c` a card in a 480 pt container, wide enough for the horizontal
 * layout.
 */
const PART = process.env.EXPO_PUBLIC_CONTAINERS_PART ?? "a";

const Media = ({ label }: { readonly label: string }): ReactElement => (
  <View className="size-full items-center justify-center bg-accent">
    <Text className="text-label-md text-accent-foreground">{label}</Text>
  </View>
);

const Chip = ({ children }: { readonly children: string }): ReactElement => (
  <View className="rounded-control border border-border-strong bg-surface-base p-(--space-2)">
    <Text className="text-label-md text-foreground">{children}</Text>
  </View>
);

export const ContainersLab = (): ReactElement => {
  const [pressed, setPressed] = useState(0);
  const start = process.env.EXPO_PUBLIC_SHEET;
  const [drawer, setDrawer] = useState(start === "drawer");
  const [modal, setModal] = useState(start === "modal");
  return (
    <View className="gap-4">
      {PART === "a" && (
        <>
          <Accordion defaultValue={["billing"]}>
            <AccordionItem value="billing" title="Billing">
              Invoices are sent on the first of the month.
            </AccordionItem>
            <AccordionItem value="plan" title="Plan">
              You can change plans at any time.
            </AccordionItem>
            <AccordionItem value="off" title="Disabled item" disabled>
              Hidden.
            </AccordionItem>
          </Accordion>
          <Accordion type="single" divided={false} defaultValue={["a"]}>
            <AccordionItem value="a" title="Single, no dividers">
              Opening another closes this one.
            </AccordionItem>
            <AccordionItem value="b" title="Second">
              Second panel.
            </AccordionItem>
          </Accordion>
          <Text className="text-caption text-foreground-muted">
            DynamicContainer, viewport (a phone is under sm, so a column)
          </Text>
          <DynamicContainer gap="sm">
            <Chip>One</Chip>
            <Chip>Two</Chip>
            <Chip>Three</Chip>
          </DynamicContainer>
          <Text className="text-caption text-foreground-muted">
            Horizontal, wrapping
          </Text>
          <DynamicContainer direction="horizontal" gap="sm" align="center">
            <Chip>One</Chip>
            <Chip>Two</Chip>
            <Chip>Three</Chip>
            <Chip>Four</Chip>
            <Chip>Five</Chip>
          </DynamicContainer>
        </>
      )}
      {PART === "b" && (
        <>
          <Card elevated>
            <CardHeader>
              <CardTitle>Plain card</CardTitle>
            </CardHeader>
            <CardBody>Body text in the muted colour.</CardBody>
            <CardFooter>
              <Button size="sm">Save</Button>
              <Button size="sm" intent="secondary">
                Cancel
              </Button>
            </CardFooter>
          </Card>
          <GraphicCard media={<Media label="16/9" />}>
            <CardTitle>Graphic card</CardTitle>
            <CardBody>A media region above the text.</CardBody>
          </GraphicCard>
        </>
      )}
      {PART === "d" && (
        <>
          <InteractiveCard
            title="Interactive card"
            media={<Media label="3/2" />}
            mediaRatio="3/2"
            onPress={() => setPressed((n) => n + 1)}
            actions={
              <Button size="sm" intent="secondary">
                Share
              </Button>
            }
          >
            One control for the media and text. Presses: {String(pressed)}
          </InteractiveCard>
          <InteractiveCard title="Disabled" disabled>
            Dimmed and not pressable.
          </InteractiveCard>
        </>
      )}
      {PART === "e" && (
        <>
          <View className="flex-row gap-2">
            <Button size="sm" onPress={() => setDrawer(true)}>
              Open drawer
            </Button>
            <Button size="sm" intent="secondary" onPress={() => setModal(true)}>
              Open modal
            </Button>
          </View>
          <Drawer
            title="Drawer"
            open={drawer}
            onOpenChange={setDrawer}
            size="md"
          >
            <Paragraph>Half height, draggable to full.</Paragraph>
            <Card elevated>
              <CardBody>A card inside the sheet drops its shadow.</CardBody>
            </Card>
            <Button intent="secondary" onPress={() => setDrawer(false)}>
              Close
            </Button>
          </Drawer>
          <Modal title="Sign in" open={modal} onOpenChange={setModal}>
            <Paragraph>Opens at the default height.</Paragraph>
            <Button onPress={() => setModal(false)}>Continue</Button>
          </Modal>
        </>
      )}
      {PART === "c" && (
        <ScrollView horizontal>
          <View className="w-[480px] gap-4">
            <GraphicCard
              media={<Media label="wide" />}
              orientation="horizontal"
            >
              <CardTitle>Horizontal</CardTitle>
              <CardBody>
                480 pt wide, so the media sits beside the text.
              </CardBody>
              <DynamicContainer responsiveTo="container" gap="sm">
                <Chip>A</Chip>
                <Chip>B</Chip>
              </DynamicContainer>
            </GraphicCard>
          </View>
        </ScrollView>
      )}
    </View>
  );
};
