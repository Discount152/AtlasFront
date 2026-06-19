import { Container } from "../../layout/container";
import { cn } from "../../../lib/cn";
import { ProductMarketingSectionHead } from "./product-marketing-section-head";
import type {
  AudienceExampleItem,
  ProductMarketingSectionHead as ProductMarketingSectionHeadType,
} from "./product-marketing.types";

export type AudienceExamplesSectionProps = ProductMarketingSectionHeadType & {
  items: AudienceExampleItem[];
  id?: string;
  className?: string;
};

/** Audience example cards for product-marketing homepages. */
export function AudienceExamplesSection({
  kicker,
  title,
  description,
  items,
  id = "audience-examples",
  className,
}: AudienceExamplesSectionProps) {
  const titleId = `${id}-title`;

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
        <ul className="af-audience-grid list-none p-0 m-0">
          {items.map((item) => (
            <li key={item.id}>
              <article className="af-audience-card">
                <div>
                  <h3 className="text-[21px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3.5 text-sm leading-[1.48] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <div className="af-audience-line" aria-hidden="true" />
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
