import { Paragraph } from "@retrojb/ui-native";
import { type ReactElement } from "react";

import { DensityLab } from "../DensityLab";
import { LabScreen, Section } from "../LabScreen";
import { Probe } from "../Probe";
import { ShadowLab } from "../ShadowLab";
import { TypographyLab } from "../TypographyLab";

export default function MoreTab(): ReactElement {
  return (
    <LabScreen>
      <Section name="paragraph" title="Paragraph">
        <Paragraph size="lg">Large body text</Paragraph>
        <Paragraph size="md">Medium body text</Paragraph>
        <Paragraph size="sm" tone="muted">
          Small muted body text
        </Paragraph>
      </Section>
      <Section name="typography" title="Typography">
        <TypographyLab />
      </Section>
      <Section name="shadows" title="Shadows">
        <ShadowLab />
      </Section>
      <Section name="density" title="Density">
        <DensityLab />
      </Section>
      <Section name="probes" title="Probes: does Uniwind resolve it?">
        <Probe className="bg-accent" />
        <Probe className="bg-surface-raised-1" />
        <Probe className="text-foreground-muted" />
        <Probe className="border border-border-strong" />
        <Probe className="rounded-control" />
        <Probe className="p-(--space-4)" />
        <Probe className="h-(--control-height-md)" />
        <Probe className="text-label-md" />
        <Probe className="shadow-raised-1" />
        <Probe className="outline-offset-2" />
        <Probe className="transition-colors" />
      </Section>
    </LabScreen>
  );
}
