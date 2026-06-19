"use client";



import { useState, type CSSProperties } from "react";

import { Container } from "../../layout/container";

import { cn } from "../../../lib/cn";

import { ProductMarketingCtaButton } from "./product-marketing-cta-button";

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



function TemplateCard({

  item,

  duplicate = false,

  isSelected,

  onSelect,

}: {

  item: TemplateShowcaseItem;

  duplicate?: boolean;

  isSelected: boolean;

  onSelect: (id: string) => void;

}) {

  return (

    <article

      className={cn(

        "af-template-card grid shrink-0 overflow-hidden rounded-marketing-xl border border-border bg-surface shadow-card-marketing transition-[transform,box-shadow,border-color] duration-[var(--motion-duration-calm)] ease-[var(--motion-ease-calm)] hover:-translate-y-1 hover:shadow-hero-marketing motion-reduce:transition-none motion-reduce:hover:translate-y-0",

        isSelected && "is-selected",

      )}

      data-template={item.id}

      aria-hidden={duplicate ? true : undefined}

      onClick={(event) => {

        if (duplicate || event.target instanceof HTMLAnchorElement) {

          return;

        }

        if ((event.target as HTMLElement).closest("a")) {

          return;

        }

        onSelect(item.id);

      }}

      onKeyDown={(event) => {

        if (duplicate || event.target instanceof HTMLAnchorElement) {

          return;

        }

        if (event.key === "Enter" || event.key === " ") {

          event.preventDefault();

          onSelect(item.id);

        }

      }}

      role={duplicate ? undefined : "button"}

      tabIndex={duplicate ? -1 : 0}

    >

      <div className="af-template-preview" aria-hidden="true" />



      <div className="af-template-body">

        <h3 className="text-2xl font-semibold leading-[1.12] tracking-[-0.02em] text-foreground">

          {item.title}

        </h3>

        <p className="text-sm leading-[1.5] text-muted-foreground">{item.description}</p>

        <span className="af-template-starts-label">{item.startsLabel}</span>

        <div className="af-template-actions">

          <ProductMarketingCtaButton

            cta={item.useTemplate}

            variant="ghost"

            className="af-template-use-button min-h-11 px-4 text-sm"

          />

          <span className="af-template-status">

            {isSelected ? "Selected" : "Preview"}

          </span>

        </div>

      </div>

    </article>

  );

}



const TEMPLATE_BELT_COPY_COUNT = 3;



function TemplateTrackSet({

  templates,

  duplicate,

  selectedId,

  onSelect,

}: {

  templates: TemplateShowcaseItem[];

  duplicate?: boolean;

  selectedId: string;

  onSelect: (id: string) => void;

}) {

  return (

    <div className="af-template-track-set" aria-hidden={duplicate ? true : undefined}>

      {templates.map((item) => (

        <TemplateCard

          key={duplicate ? `${item.id}-belt-dup` : item.id}

          item={item}

          duplicate={duplicate}

          isSelected={item.id === selectedId}

          onSelect={onSelect}

        />

      ))}

    </div>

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

  const [selectedId, setSelectedId] = useState(templates[0]?.id ?? "");



  return (

    <section

      className={cn("af-marketing-section-tight bg-background", className)}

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



      <div className="af-template-belt w-full" aria-labelledby={titleId}>

        <div

          className={cn(

            "af-template-track flex w-max",

            templates.length > 0 && "af-template-track-alt-motion",

          )}

          style={

            templates.length > 0

              ? ({

                  "--af-template-belt-copies": TEMPLATE_BELT_COPY_COUNT,

                } as CSSProperties)

              : undefined

          }

        >

          {Array.from({ length: TEMPLATE_BELT_COPY_COUNT }, (_, copyIndex) => (

            <TemplateTrackSet

              key={copyIndex}

              templates={templates}

              duplicate={copyIndex > 0}

              selectedId={selectedId}

              onSelect={setSelectedId}

            />

          ))}

        </div>

      </div>

    </section>

  );

}


