import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { GalleryItem } from "@/features/gallery/types/gallery.types";

export type GalleryCardProps = {
  item: GalleryItem;
  className?: string;
};

export function GalleryCard({ item, className }: GalleryCardProps) {
  const { image } = item;

  return (
    <Card className={cn("flex h-full flex-col gap-4 overflow-hidden p-0", className)}>
      <div className="relative aspect-[4/3] bg-surface-muted">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <p className="flex h-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
            Image placeholder for {item.title}
          </p>
        )}
      </div>
      <div className="space-y-3 px-6 pb-6">
        <div className="flex flex-wrap items-center gap-2">
          {item.category ? <Badge>{item.category}</Badge> : null}
          <h2 className="text-lg font-semibold text-foreground">{item.title}</h2>
        </div>
        {item.description ? (
          <p className="text-sm text-muted-foreground">{item.description}</p>
        ) : null}
      </div>
    </Card>
  );
}
