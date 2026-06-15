import { Container } from "../../layout/container";

import { cn } from "../../../lib/cn";

import { ProductMarketingCtaButton } from "./product-marketing-cta-button";

import { ProductMarketingKicker } from "./product-marketing-kicker";

import type { ProductMarketingCta } from "./product-marketing.types";



export type BuilderHeroShowcaseSectionProps = {

  eyebrow?: string;

  title: string;

  description: string;

  primaryCta: ProductMarketingCta;

  secondaryCta?: ProductMarketingCta;

  proofPills?: string[];

  exportChipLabel?: string;

  className?: string;

};



function HeroPreviewScene() {

  return (

    <div

      className="pointer-events-none absolute inset-x-0 top-[4.5rem] bottom-0 -z-10 hidden overflow-hidden md:inset-x-auto md:left-[28%] md:right-[-12%] md:block"

      aria-hidden="true"

    >

      <div

        className="absolute inset-0 opacity-[0.54]"

        style={{

          backgroundImage:

            "linear-gradient(90deg, color-mix(in oklch, var(--border), transparent 48%) 1px, transparent 1px), linear-gradient(color-mix(in oklch, var(--border), transparent 52%) 1px, transparent 1px)",

          backgroundSize: "52px 52px",

          maskImage:

            "linear-gradient(90deg, transparent, black 16%, black 78%, transparent)",

        }}

      />



      <div className="af-hero-showcase-card-side-a absolute right-[38%] top-[11rem] hidden w-[min(24vw,360px)] rotate-[-6deg] overflow-hidden rounded-marketing-xl border border-border/80 bg-surface/80 shadow-hero-marketing backdrop-blur-md lg:block">

        <PreviewToolbar />

        <div className="space-y-3 bg-gradient-to-b from-surface to-surface-soft p-6">

          <PreviewBlockRow count={2} />

          <PreviewBlockRow count={2} />

        </div>

      </div>



      <div className="af-hero-showcase-card-main absolute right-[5vw] top-10 h-[430px] w-[min(34vw,560px)] overflow-hidden rounded-marketing-xl border border-border/80 bg-surface/85 shadow-hero-marketing backdrop-blur-md md:h-[580px] md:right-[7vw] md:top-16">

        <PreviewToolbar />

        <div className="space-y-6 bg-gradient-to-b from-surface to-surface-soft p-6">

          <PreviewNav />

          <div className="grid grid-cols-[1fr_0.75fr] gap-4">

            <div className="space-y-3 py-2">

              <div className="h-3 w-24 rounded-full bg-marketing-accent" />

              <div className="h-5 w-4/5 rounded-full bg-foreground/85" />

              <div className="h-3 w-full rounded-full bg-muted/35" />

              <div className="h-3 w-2/3 rounded-full bg-muted/35" />

            </div>

            <div className="rounded-marketing-md bg-gradient-to-br from-marketing-accent/25 to-primary/10" />

          </div>

          <div className="grid grid-cols-3 gap-3">

            <PreviewMiniSection />

            <PreviewMiniSection />

            <PreviewMiniSection />

          </div>

        </div>

      </div>



      <div className="af-hero-showcase-card-side-b absolute right-[4vw] top-[32rem] hidden w-[min(25vw,390px)] rotate-[5deg] overflow-hidden rounded-marketing-xl border border-border/80 bg-surface/80 shadow-card-marketing backdrop-blur-md lg:block">

        <PreviewToolbar />

        <div className="grid grid-cols-3 gap-3 bg-gradient-to-b from-surface to-surface-soft p-6">

          <PreviewMiniSection compact />

          <PreviewMiniSection compact />

          <PreviewMiniSection compact />

        </div>

      </div>



      <ExportChip />

    </div>

  );

}



function ExportChip() {

  return (

    <div className="af-export-chip absolute right-[min(8vw,110px)] top-[28rem] hidden w-[min(390px,30vw)] min-w-[270px] rounded-marketing-lg border border-marketing-accent/30 bg-marketing-accent/5 p-[18px] lg:block lg:top-[650px]">

      <p className="text-xs font-bold uppercase tracking-[0.08em] text-marketing-accent-strong">

        Export-ready package

      </p>

      <div className="mt-3 space-y-2">

        <div className="flex items-center justify-between gap-3 rounded-[14px] border border-border/80 bg-surface px-3 py-[11px] text-[13px] font-semibold text-foreground">

          <span>index.html</span>

          <span className="font-medium text-muted-foreground">prepared</span>

        </div>

        <div className="flex items-center justify-between gap-3 rounded-[14px] border border-border/80 bg-surface px-3 py-[11px] text-[13px] font-semibold text-foreground">

          <span>styles.css</span>

          <span className="font-medium text-muted-foreground">prepared</span>

        </div>

      </div>

    </div>

  );

}



function PreviewToolbar() {

  return (

    <div className="flex h-11 items-center justify-between gap-3 border-b border-border bg-surface-soft/80 px-4">

      <div className="flex gap-1.5" aria-hidden="true">

        <span className="size-2 rounded-full bg-muted/50" />

        <span className="size-2 rounded-full bg-muted/50" />

        <span className="size-2 rounded-full bg-muted/50" />

      </div>

      <div className="h-4 w-32 rounded-full bg-border/70" aria-hidden="true" />

    </div>

  );

}



function PreviewNav() {

  return (

    <div className="flex items-center justify-between gap-4">

      <div className="h-4 w-28 rounded-full bg-foreground/85" aria-hidden="true" />

      <div className="flex gap-2" aria-hidden="true">

        <span className="h-2.5 w-11 rounded-full bg-muted/35" />

        <span className="h-2.5 w-11 rounded-full bg-muted/35" />

        <span className="h-2.5 w-11 rounded-full bg-muted/35" />

      </div>

    </div>

  );

}



function PreviewBlockRow({ count }: { count: number }) {

  return (

    <div className="space-y-2 rounded-marketing-md border border-border/70 bg-surface p-3">

      {Array.from({ length: count }).map((_, index) => (

        <div

          key={index}

          className="h-2.5 rounded-full bg-muted/35"

          aria-hidden="true"

        />

      ))}

    </div>

  );

}



function PreviewMiniSection({ compact = false }: { compact?: boolean }) {

  return (

    <div className="space-y-2 rounded-marketing-md border border-border/70 bg-surface p-3">

      {Array.from({ length: compact ? 2 : 3 }).map((_, index) => (

        <div

          key={index}

          className="h-2 rounded-full bg-muted/35"

          aria-hidden="true"

        />

      ))}

    </div>

  );

}



/** Animated finished-site preview hero for product-marketing homepages. */

export function BuilderHeroShowcaseSection({

  eyebrow,

  title,

  description,

  primaryCta,

  secondaryCta,

  proofPills = [],

  className,

}: BuilderHeroShowcaseSectionProps) {

  const primary = {
    ...primaryCta,
    icon: primaryCta.icon ?? "arrow-right",
  };
  const secondary = secondaryCta
    ? {
        ...secondaryCta,
        icon: secondaryCta.icon ?? "menu-lines",
      }
    : undefined;



  return (

    <section

      className={cn(

        "relative isolate overflow-hidden bg-background pt-28 pb-20 sm:pt-32 sm:pb-[5.125rem] lg:min-h-[820px] lg:py-32",

        className,

      )}

      aria-labelledby="builder-hero-showcase-title"

    >

      <HeroPreviewScene />

      <Container size="marketing" className="relative">

        <div className="max-w-[760px] space-y-6 pt-[22px]">

          {eyebrow ? <ProductMarketingKicker>{eyebrow}</ProductMarketingKicker> : null}

          <h1

            id="builder-hero-showcase-title"

            className="af-marketing-display-hero text-balance font-semibold text-foreground"

          >

            {title}

          </h1>

          <p className="max-w-[62ch] text-pretty text-lg leading-[1.48] text-muted-foreground sm:text-[clamp(1.125rem,2.2vw,1.4375rem)]">

            {description}

          </p>

          <div className="flex flex-wrap gap-3 pt-2">

            <ProductMarketingCtaButton cta={primary} variant="primary" />

            {secondary ? (

              <ProductMarketingCtaButton cta={secondary} variant="outline" />

            ) : null}

          </div>

          {proofPills.length > 0 ? (

            <ul

              className="flex flex-wrap gap-2.5 pt-2"

              aria-label="Product highlights"

            >

              {proofPills.map((pill) => (

                <li key={pill} className="af-marketing-proof-pill">

                  {pill}

                </li>

              ))}

            </ul>

          ) : null}

        </div>

      </Container>

    </section>

  );

}

