import { Container } from "../../layout/container";
import { Section } from "../../layout/section";
import { cn } from "../../../lib/cn";
import type {
  ProductMarketingSectionHead,
  TemplateShowcaseItem,
} from "./product-marketing.types";

export type TemplateShowcaseSectionProps = ProductMarketingSectionHead & {
  templates: TemplateShowcaseItem[];
  id?: string;
  className?: string;
};

function TemplateCard({ item }: { item: TemplateShowcaseItem }) {
  return (
    <article className="group w-[min(100%,320px)] shrink-0 overflow-hidden rounded-marketing-xl border border-border bg-surface shadow-card-marketing transition-[transform,box-shadow] duration-[var(--motion-duration-calm)] ease-[var(--motion-ease-calm)] hover:-translate-y-1 hover:shadow-hero-marketing motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div
        className="h-44 bg-gradient-to-br from-marketing-accent/20 via-primary/10 to-surface-soft"
        aria-hidden="true"
      />
      <div className="flex items-start justify-between gap-4 p-5">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {item.title}
          </h3>
          <p className="text-sm leading-6 text-muted-foreground">
            {item.description}
          </p>
        </div>
        <span
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-marketing-accent group-hover:text-marketing-accent"
          aria-hidden="true"
        >
          ↗
        </span>
      </div>
    </article>
  );
}

/** Large template showcase cards for product-marketing homepages. */
export function TemplateShowcaseSection({
  kicker,
  title,
  description,
  templates,
  id = "template-showcase",
  className,
}: TemplateShowcaseSectionProps) {
  const titleId = `${id}-title`;

  return (
    <Section spacing="lg" tone="default" className={className} id={id}>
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

        <div
          className="overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-labelledby={titleId}
        >
          <div
            className={cn(
              "flex w-max gap-5",
              templates.length > 3 && "af-template-track-motion",
            )}
          >
            {templates.map((item) => (
              <TemplateCard key={item.id} item={item} />
            ))}
            {templates.length > 3
              ? templates.map((item) => (
                  <TemplateCard key={`${item.id}-duplicate`} item={item} />
                ))
              : null}
          </div>
        </div>
      </Container>
    </Section>
  );
}
