import { type ReactElement } from "react";

import { FormsLab } from "../FormsLab";
import { LabScreen, Section } from "../LabScreen";

export default function FormsTab(): ReactElement {
  return (
    <LabScreen>
      <Section name="forms" title="Forms">
        <FormsLab />
      </Section>
    </LabScreen>
  );
}
