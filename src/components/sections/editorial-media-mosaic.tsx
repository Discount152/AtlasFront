import Image from "next/image";
import Link from "next/link";
import { Container } from "../layout/container";
import { Section } from "../layout/section";
import { cn } from "../../lib/cn";
import { editorialWorkItemHasImage } from "../../lib/editorial-media-mosaic-readiness";
import type {
  EditorialMediaMosaicProps,
  EditorialMediaMosaicWorkItem,
} from "./editorial-media-mosaic.types";

export type { EditorialMediaMosaicProps } from "./editorial-media-mosaic.types";
export type {
  EditorialMediaMosaicWorkImage,
  EditorialMediaMosaicWorkItem,
  EditorialMediaMosaicWorkNoImage,
} from "./editorial-media-mosaic.types";

type MosaicWorkSlotProps = {
  item: EditorialMediaMosaicWorkItem;
  slotLabel: string;
  aspectClassName: string;
};

function MosaicWorkSlot({
  item,
  slotLabel,
  aspectClassName,
}: MosaicWorkSlotProps) {
  const hasImage = editorialWorkItemHasImage(item.image);
  const image = hasImage ? item.image : undefined;

  return (
    <article className="flex h-full flex-col gap-3">
      <figure
        className={cn(
          "relative w-full overflow-hidden rounded-xl border border-border bg-surface-muted",
          aspectClassName,
        )}
      >
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 33vw"
          />
        ) : (
          <figcaption className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center">
            <span className="sr-only">
              {slotLabel}: {item.noImage.label}
              {item.noImage.prompt ? `. ${item.noImage.prompt}` : ""}
              {item.noImage.metadataPrompt
                ? `. ${item.noImage.metadataPrompt}`
                : ""}
            </span>
            <p
              aria-hidden="true"
              className="text-sm font-medium text-foreground"
            >
              {item.noImage.label}
            </p>
            {item.noImage.prompt ? (
              <p
                aria-hidden="true"
                className="max-w-[16rem] text-xs text-muted-foreground"
              >
                {item.noImage.prompt}
              </p>
            ) : null}
            {item.noImage.metadataPrompt ? (
              <p
                aria-hidden="true"
                className="max-w-[16rem] text-[11px] uppercase tracking-wide text-muted-foreground"
              >
                {item.noImage.metadataPrompt}
              </p>
            ) : null}
          </figcaption>
        )}
      </figure>

      <div className="space-y-1.5">
        {item.titlePrompt ? (
          <p className="text-sm font-medium text-foreground">{item.titlePrompt}</p>
        ) : null}
        {item.caption ? (
          <p className="text-sm leading-relaxed text-muted-foreground">
            {item.caption}
          </p>
        ) : null}
        {item.metadata ? (
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            {item.metadata}
          </p>
        ) : null}
        {item.href ? (
          <Link
            href={item.href}
            className="inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            View work details
          </Link>
        ) : null}
      </div>
    </article>
  );
}

export function EditorialMediaMosaic({
  title,
  description,
  dominant,
  supporting,
  className,
}: EditorialMediaMosaicProps) {
  return (
    <Section spacing="lg" tone="default" className={className}>
      <Container className="space-y-10">
        {title || description ? (
          <div className="max-w-2xl space-y-3">
            {title ? (
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="text-base text-muted-foreground">{description}</p>
            ) : null}
          </div>
        ) : null}

        <div className="grid gap-4 lg:grid-cols-12 lg:grid-rows-2 lg:gap-5">
          <div className="lg:col-span-8 lg:row-span-2">
            <MosaicWorkSlot
              item={dominant}
              slotLabel="Primary work slot"
              aspectClassName="aspect-[3/4] lg:min-h-[28rem]"
            />
          </div>

          {supporting.map((item, index) => (
            <div
              key={`${item.noImage.label}-${index}`}
              className="lg:col-span-4"
            >
              <MosaicWorkSlot
                item={item}
                slotLabel={`Supporting work slot ${index + 1}`}
                aspectClassName="aspect-[4/3]"
              />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
