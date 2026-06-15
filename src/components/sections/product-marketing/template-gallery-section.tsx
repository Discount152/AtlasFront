import { Container } from "../../layout/container";
import { cn } from "../../../lib/cn";
import { ProductMarketingCtaButton } from "./product-marketing-cta-button";
import { ProductMarketingSectionHead } from "./product-marketing-section-head";
import type {
  ProductMarketingSectionHead as ProductMarketingSectionHeadType,
  TemplateStartingPointItem,
} from "./product-marketing.types";

export type TemplateGallerySectionProps = Partial<ProductMarketingSectionHeadType> & {
  items: TemplateStartingPointItem[];
  id?: string;
  className?: string;
};

function TemplateStartingPointCard({ item }: { item: TemplateStartingPointItem }) {
  return (
    <article className="af-template-starting-point-card overflow-hidden rounded-marketing-xl border border-border bg-surface shadow-card-marketing transition-[transform,box-shadow] duration-[var(--motion-duration-calm)] ease-[var(--motion-ease-calm)] hover:-translate-y-1 hover:shadow-hero-marketing motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="af-template-preview" aria-hidden="true" />
      <div className="flex flex-col gap-4 p-[18px]">
        <div className="space-y-3">
          <h3 className="text-xl font-semibold leading-[1.12] tracking-[-0.02em] text-foreground sm:text-2xl">
            {item.title}
          </h3>
          <p className="text-sm leading-[1.48] text-muted-foreground">{item.description}</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Best for: </span>
            {item.bestFor}
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-marketing-accent-strong">
            Starts with
          </p>
          <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
            {item.startsWith.map((entry) => (
              <li key={entry} className="flex gap-2">
                <span aria-hidden="true" className="text-marketing-accent-strong">
                  ·
                </span>
                <span>{entry}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto space-y-2 pt-1">
          <ProductMarketingCtaButton cta={item.primaryCta} variant="primary" />
          {item.reassurance ? (
            <p className="text-xs leading-relaxed text-muted-foreground">{item.reassurance}</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/** Grid of template starting-point cards for recipe or template picker pages. */
export function TemplateGallerySection({
  kicker,
  title,
  description,
  items,
  id = "template-gallery",
  className,
}: TemplateGallerySectionProps) {
  const titleId = title ? `${id}-title` : undefined;
  const hasHead = Boolean(kicker || title || description);

  return (
    <section
      className={cn("af-marketing-section bg-background", className)}
      id={id}
      aria-labelledby={titleId}
    >
      <Container size="marketing" className="space-y-8">
        {hasHead ? (
          <ProductMarketingSectionHead
            kicker={kicker}
            title={title ?? ""}
            description={description}
            titleId={titleId}
          />
        ) : null}

        <ul
          className="af-template-gallery-grid list-none p-0"
          aria-label={title ? undefined : "Template starting points"}
        >
          {items.map((item) => (
            <li key={item.id}>
              <TemplateStartingPointCard item={item} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
