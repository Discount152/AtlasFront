import { Container } from "../../layout/container";

import { cn } from "../../../lib/cn";

import { ProductMarketingIconArrowUpRight } from "./product-marketing-icons";

import { ProductMarketingSectionHead } from "./product-marketing-section-head";

import type {

  ProductMarketingSectionHead as ProductMarketingSectionHeadType,

  TemplateShowcaseItem,

} from "./product-marketing.types";



export type TemplateShowcaseSectionProps = ProductMarketingSectionHeadType & {

  templates: TemplateShowcaseItem[];

  id?: string;

  className?: string;

};



function TemplateCard({ item }: { item: TemplateShowcaseItem }) {

  return (

    <article className="af-template-card grid shrink-0 content-between overflow-hidden rounded-marketing-xl border border-border bg-surface p-[18px] shadow-card-marketing transition-[transform,box-shadow] duration-[var(--motion-duration-calm)] ease-[var(--motion-ease-calm)] hover:-translate-y-2 hover:shadow-hero-marketing motion-reduce:transition-none motion-reduce:hover:translate-y-0">

      <div className="af-template-preview" aria-hidden="true" />

      <div className="mt-[18px] flex items-end justify-between gap-4">

        <div>

          <h3 className="text-2xl font-semibold leading-[1.08] tracking-[-0.02em] text-foreground">

            {item.title}

          </h3>

          <p className="mt-[7px] text-sm leading-[1.48] text-muted-foreground">

            {item.description}

          </p>

        </div>

        <span className="af-template-mini-arrow" aria-hidden="true">

          <ProductMarketingIconArrowUpRight className="size-[18px] stroke-current [fill:none] [stroke-width:2] [stroke-linecap:round] [stroke-linejoin:round]" />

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

    <section

      className={cn("af-marketing-section-tight bg-background", className)}

      id={id}

      aria-labelledby={titleId}

    >

      <Container size="marketing" className="space-y-7">

        <ProductMarketingSectionHead

          kicker={kicker}

          title={title}

          description={description}

          titleId={titleId}

        />



        <div className="af-template-belt" aria-labelledby={titleId}>

          <div

            className={cn(

              "flex w-max gap-[18px]",

              templates.length > 3 && "af-template-track-motion",

            )}

          >

            {templates.map((item) => (

              <TemplateCard key={item.id} item={item} />

            ))}

            {templates.length > 3
              ? templates.map((item) => (
                  <div key={`${item.id}-duplicate`} aria-hidden="true">
                    <TemplateCard item={item} />
                  </div>
                ))
              : null}

          </div>

        </div>

      </Container>

    </section>

  );

}

