import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { SectionPresentation } from "@/platform/schema/section-presentation";

const spacingClasses = {
  compact: "py-8 sm:py-10",
  normal: "py-12 sm:py-16",
  spacious: "py-16 sm:py-20",
} as const;

const toneClasses = {
  default: "bg-background",
  muted: "border-y border-border bg-surface-muted/40",
  accent: "border-b border-border bg-surface",
} as const;

export type SchemaSectionShellProps = {
  presentation?: SectionPresentation;
  children: ReactNode;
};

/** Applies schema presentation metadata around a registered section render. */
export function SchemaSectionShell({
  presentation,
  children,
}: SchemaSectionShellProps) {
  const spacing = presentation?.spacing ?? "normal";
  const tone = presentation?.tone ?? "default";

  return (
    <div
      className={cn(spacingClasses[spacing], toneClasses[tone])}
      data-schema-spacing={spacing}
      data-schema-tone={tone}
    >
      {children}
    </div>
  );
}
