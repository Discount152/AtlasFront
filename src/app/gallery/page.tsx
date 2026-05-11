import { galleryPageContent } from "@/content/gallery/gallery.content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getGalleryItems } from "@/features/gallery/data/get-gallery-items";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: galleryPageContent.title,
  description: galleryPageContent.intro,
  pathname: "/gallery",
});

export default function GalleryPage() {
  const items = getGalleryItems();

  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <header className="space-y-4">
        <Badge>Visuals</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {galleryPageContent.title}
        </h1>
        <p className="max-w-3xl text-lg text-muted-foreground">
          {galleryPageContent.intro}
        </p>
      </header>

      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <Card className="flex h-full flex-col gap-4 p-0 overflow-hidden">
              <div
                role="img"
                aria-label={item.imageAlt}
                className="aspect-[4/3] bg-surface-muted"
              />
              <div className="space-y-3 px-6 pb-6">
                <div className="flex flex-wrap items-center gap-2">
                  {item.category ? <Badge>{item.category}</Badge> : null}
                  <h2 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground">{item.caption}</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        <Button href="/contact" variant="primary">
          Discuss a shoot
        </Button>
        <Button href="/services" variant="outline">
          View services
        </Button>
      </div>
    </div>
  );
}
