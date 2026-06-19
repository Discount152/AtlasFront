"use client";

import { useId, useState } from "react";
import { Container } from "../../layout/container";
import { cn } from "../../../lib/cn";
import { ProductMarketingSectionHead } from "./product-marketing-section-head";
import type {
  GuidedCreationFlowStep,
  ProductMarketingSectionHead as ProductMarketingSectionHeadType,
} from "./product-marketing.types";

export type GuidedCreationFlowSectionProps = ProductMarketingSectionHeadType & {
  steps: GuidedCreationFlowStep[];
  id?: string;
  className?: string;
};

/** Guided choose → shape → preview → handoff section with step preview panel. */
export function GuidedCreationFlowSection({
  kicker,
  title,
  description,
  steps,
  id = "guided-creation-flow",
  className,
}: GuidedCreationFlowSectionProps) {
  const titleId = `${id}-title`;
  const baseId = useId();
  const [activeStepId, setActiveStepId] = useState(steps[0]?.id ?? "");
  const activeStep =
    steps.find((step) => step.id === activeStepId) ?? steps[0] ?? null;

  if (!activeStep) {
    return null;
  }

  return (
    <section
      className={cn("af-marketing-section bg-background", className)}
      id={id}
      aria-labelledby={titleId}
    >
      <Container size="marketing" className="af-marketing-container-centered mb-7">
        <ProductMarketingSectionHead
          kicker={kicker}
          title={title}
          description={description}
          titleId={titleId}
          layout="stack"
          className="af-marketing-section-head--center"
        />
      </Container>

      <Container size="marketing" className="af-marketing-container-centered">
        <div className="grid gap-6 lg:grid-cols-[minmax(280px,0.85fr)_minmax(360px,1.15fr)]">
          <div
            role="tablist"
            aria-label="Creation flow steps"
            className="grid gap-3"
          >
            {steps.map((step) => {
              const selected = step.id === activeStep.id;
              const tabId = `${baseId}-${step.id}-tab`;
              const panelId = `${baseId}-${step.id}-panel`;

              return (
                <button
                  key={step.id}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={panelId}
                  onClick={() => setActiveStepId(step.id)}
                  className={cn(
                    "af-flow-step w-full border bg-surface p-5 text-left motion-reduce:transition-none",
                    selected ? "border-marketing-accent/40" : "border-border",
                  )}
                >
                  <span className="af-marketing-kicker-plain mb-2 block">
                    {step.stepLabel}
                  </span>
                  <strong className="mt-2 block text-[25px] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground">
                    {step.title}
                  </strong>
                  <p className="mt-2 text-sm leading-[1.45] text-muted-foreground">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          <aside
            id={`${baseId}-${activeStep.id}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-${activeStep.id}-tab`}
            aria-live="polite"
            className="af-flow-preview-panel rounded-[2rem] border border-border bg-surface/95 p-[22px] shadow-hero-marketing"
          >
            <div className="relative grid min-h-[476px] content-between overflow-hidden rounded-3xl border border-border bg-surface p-7">
              <div>
                <span className="af-marketing-kicker-plain block">
                  {activeStep.previewKicker}
                </span>
                <h3 className="af-marketing-display-flow mt-[15px] font-semibold text-foreground">
                  {activeStep.previewTitle}
                </h3>
                <p className="mt-4 max-w-[48ch] text-base leading-[1.55] text-muted-foreground">
                  {activeStep.previewText}
                </p>
                <div className="mt-[34px] grid grid-cols-3 gap-3" aria-hidden="true">
                  <div className="af-flow-block" />
                  <div className="af-flow-block" />
                  <div className="af-flow-block" />
                </div>
              </div>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 text-sm leading-[1.4] text-muted-foreground">
                <span>{activeStep.previewNote}</span>
                <span className="af-marketing-status-pill">
                  {activeStep.statusLabel}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
