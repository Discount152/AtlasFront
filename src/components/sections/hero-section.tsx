import type { HomeHero } from "@/content/pages/home.content";
import { cn } from "@/lib/cn";

type HeroSectionProps = {
  hero: HomeHero;
  className?: string;
};

export function HeroSection({ hero, className }: HeroSectionProps) {
  return (
    <section
      className={cn(
        "border-b border-border bg-surface px-4 py-16 sm:px-6 sm:py-24",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl space-y-6 text-center sm:text-left">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">
          {hero.eyebrow}
        </p>
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {hero.title}
        </h1>
        <p className="text-pretty text-lg text-muted-foreground sm:text-xl">
          {hero.subtitle}
        </p>
      </div>
    </section>
  );
}
