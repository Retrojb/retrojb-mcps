"use client";

import { ChevronDown } from "lucide-react";
import { type ReactElement, useId } from "react";

import { Icon } from "../../content/icon";
import { useAccordionContext } from "./context";
import { accordionStyles } from "./styles";
import type { IAccordionItemProps } from "./types";

/**
 * One item in an `Accordion`: a heading holding the button that shows or hides
 * the panel below it.
 *
 * @public
 */
const AccordionItem = ({
  value,
  title,
  children,
  disabled = false,
  headingLevel,
  triggerClassName,
  panelClassName,
  className,
  ...props
}: IAccordionItemProps): ReactElement => {
  const context = useAccordionContext("AccordionItem");
  const slots = accordionStyles({ divided: context.divided });

  const baseId = useId();
  const triggerId = `${baseId}-trigger`;
  const panelId = `${baseId}-panel`;
  const open = context.openValues.includes(value);

  const Heading = `h${headingLevel ?? context.headingLevel}` as const;

  return (
    <div
      data-state={open ? "open" : "closed"}
      className={slots.item({ class: className })}
      {...props}
    >
      <Heading className={slots.heading()}>
        <button
          type="button"
          id={triggerId}
          data-accordion-trigger=""
          aria-expanded={open}
          aria-controls={panelId}
          disabled={disabled}
          className={slots.trigger({ class: triggerClassName })}
          onClick={() => context.setItemOpen(value, !open)}
        >
          <span className="min-w-0">{title}</span>
          <Icon icon={ChevronDown} size="md" className={slots.chevron()} />
        </button>
      </Heading>
      <div
        id={panelId}
        // Named only as a region: a name on a plain `<div>` is not exposed, so
        // without the role `aria-labelledby` would be noise.
        role={context.panelsAsRegions ? "region" : undefined}
        aria-labelledby={context.panelsAsRegions ? triggerId : undefined}
        hidden={!open}
        className={slots.panel({ class: panelClassName })}
      >
        {children}
      </div>
    </div>
  );
};

export { AccordionItem };
