import { type ReactElement } from "react";

import { AlertsLab } from "../AlertsLab";
import { LabScreen, Section } from "../LabScreen";

export default function AlertsTab(): ReactElement {
  return (
    <LabScreen>
      <Section name="alerts" title="Alerts">
        <AlertsLab />
      </Section>
    </LabScreen>
  );
}
