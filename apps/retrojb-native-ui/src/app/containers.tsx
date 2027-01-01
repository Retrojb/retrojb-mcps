import { type ReactElement } from "react";

import { ContainersLab } from "../ContainersLab";
import { LabScreen, Section } from "../LabScreen";
import { OverlayLab } from "../OverlayLab";

export default function ContainersTab(): ReactElement {
  return (
    <LabScreen>
      <Section name="containers" title="Containers">
        <ContainersLab />
      </Section>
      <Section name="overlays" title="Overlays">
        <OverlayLab />
      </Section>
    </LabScreen>
  );
}
