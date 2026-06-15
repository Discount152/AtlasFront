"use client";

import { useId, useState } from "react";
import { Container } from "../../layout/container";
import { Section } from "../../layout/section";
import { cn } from "../../../lib/cn";
import type {
  GuidedCreationFlowStep,
  ProductMarketingSectionHead,
} from "./product-marketing.types";

export type GuidedCreationFlowSectionProps = ProductMarketingSectionHead & {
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
    <Section spacing="lg" tone="muted" className={className} id={id}>
      <Container className="space-y-10">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end">
          <div className="space-y-3">
            {kicker ? (
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-marketing-accent">
                {kicker}
              </p>
            ) : null}
            <h2
              id={titleId}
              className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {title}
            </h2>
          </div>
          {description ? (
            <p className="text-base leading-7 text-muted-foreground lg:text-lg">
              {description}
            </p>
          ) : null}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div
            role="tablist"
            aria-label="Creation flow steps"
            className="space-y-3"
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
                    "w-full rounded-marketing-lg border px-5 py-4 text-left transition-[border-color,background-color,box-shadow] duration-[var(--motion-duration-calm)] ease-[var(--motion-ease-calm)] motion-reduce:transition-none",
                    selected
                      ? "border-marketing-accent/40 bg-surface shadow-card-marketing"
                      : "border-border bg-surface/70 hover:border-border-strong",
                  )}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-marketing-accent">
                    {step.stepLabel}
                  </span>
                  <strong className="mt-2 block text-lg font-semibold text-foreground">
                    {step.title}
                  </strong>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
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
            className="rounded-marketing-xl border border-border bg-surface p-6 shadow-card-marketing sm:p-8"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-marketing-accent">
              {activeStep.stepLabel}
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
              {activeStep.previewTitle}
            </h3>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              {activeStep.previewText}
            </p>
            <div
              className="mt-6 grid grid-cols-3 gap-3"
              aria-hidden="true"
            >
              <div className="h-24 rounded-marketing-md bg-gradient-to-br from-marketing-accent/20 to-surface-soft" />
              <div className="h-24 rounded-marketing-md bg-gradient-to-br from-primary/15 to-surface-soft" />
              <div className="h-24 rounded-marketing-md bg-gradient-to-br from-marketing-accent/10 to-surface-soft" />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm text-muted-foreground">
              <span>{activeStep.previewNote}</span>
              <span className="rounded-full border border-border bg-surface-soft px-3 py-1 font-medium text-foreground">
                {activeStep.statusLabel}
              </span>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
