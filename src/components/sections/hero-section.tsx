import type { HomeHero } from "@/content/pages/home.content";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/cn";

type HeroSectionProps = {
  hero: HomeHero;
  className?: string;
};

/** Homepage hero — full-width band; marketing pages use `PageHeroSection` instead. */
export function HeroSection({ hero, className }: HeroSectionProps) {
  return (
    <Section spacing="lg" tone="elevated" className={cn(className)}>
      <Container size="narrow" className="space-y-6 text-center sm:text-left">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">
          {hero.eyebrow}
        </p>
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {hero.title}
        </h1>
        <p className="text-pretty text-lg text-muted-foreground sm:text-xl">
          {hero.subtitle}
        </p>
      </Container>
    </Section>
  );
}
