import Image from "next/image";
import { Container } from "../layout/container";
import { Section } from "../layout/section";
import { Button } from "../ui/button";
import { cn } from "../../lib/cn";
import { mediaHeroHasImage } from "../../lib/media-hero-readiness";
import type { MediaHeroSectionProps } from "./media-hero-section.types";

export type { MediaHeroSectionProps } from "./media-hero-section.types";
export type {
  MediaHeroCta,
  MediaHeroImage,
  MediaHeroNoImageState,
} from "./media-hero-section.types";

export function MediaHeroSection({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  image,
  noImage,
  className,
}: MediaHeroSectionProps) {
  const hasImage = mediaHeroHasImage(image);

  return (
    <Section spacing="lg" tone="elevated" className={cn(className)}>
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
        <figure className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-border bg-surface-muted">
          {hasImage && image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          ) : (
            <figcaption className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
              <span className="sr-only">
                {noImage.label}
                {noImage.prompt ? `. ${noImage.prompt}` : ""}
                {noImage.caption ? `. ${noImage.caption}` : ""}
              </span>
              <p
                aria-hidden="true"
                className="text-sm font-medium text-foreground"
              >
                {noImage.label}
              </p>
              {noImage.prompt ? (
                <p
                  aria-hidden="true"
                  className="max-w-xs text-sm text-muted-foreground"
                >
                  {noImage.prompt}
                </p>
              ) : null}
              {noImage.caption ? (
                <p
                  aria-hidden="true"
                  className="max-w-xs text-xs text-muted-foreground"
                >
                  {noImage.caption}
                </p>
              ) : null}
            </figcaption>
          )}
        </figure>

        <div className="space-y-6">
          {eyebrow ? (
            <p className="text-sm font-medium uppercase tracking-wide text-primary">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="text-pretty text-lg text-muted-foreground sm:text-xl">
            {description}
          </p>
          {primaryCta || secondaryCta ? (
            <div className="flex flex-wrap gap-3">
              {primaryCta ? (
                <Button href={primaryCta.href} variant="primary">
                  {primaryCta.label}
                </Button>
              ) : null}
              {secondaryCta ? (
                <Button href={secondaryCta.href} variant="outline">
                  {secondaryCta.label}
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
