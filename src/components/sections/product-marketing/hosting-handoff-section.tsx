import { Container } from "../../layout/container";
import { Section } from "../../layout/section";
import type {
  HostingHandoffFile,
  ProductMarketingSectionHead,
} from "./product-marketing.types";

export type HostingHandoffSectionProps = ProductMarketingSectionHead & {
  packageFiles: HostingHandoffFile[];
  id?: string;
  className?: string;
};

/** Ownership / host-elsewhere block with example export-ready file list. */
export function HostingHandoffSection({
  kicker,
  title,
  description,
  packageFiles,
  id = "hosting-handoff",
  className,
}: HostingHandoffSectionProps) {
  const titleId = `${id}-title`;

  return (
    <Section spacing="lg" tone="default" className={className} id={id}>
      <Container>
        <div className="grid gap-10 rounded-marketing-xl border border-border bg-surface p-8 shadow-card-marketing lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:p-10">
          <div className="space-y-4">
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
            {description ? (
              <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                {description}
              </p>
            ) : null}
          </div>

          <div
            className="grid gap-3 sm:grid-cols-2"
            aria-label="Example export-ready file package"
          >
            {packageFiles.map((file) => (
              <div
                key={file.name}
                className="rounded-marketing-lg border border-border bg-surface-soft p-4"
              >
                <strong className="block font-semibold text-foreground">
                  {file.name}
                </strong>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {file.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
