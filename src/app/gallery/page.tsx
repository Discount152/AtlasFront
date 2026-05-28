import { galleryPageContent } from "@/content/gallery/gallery.content";
import { Container } from "@/components/layout/container";
import { PageHeroSection } from "@/components/sections/page-hero-section";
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
    <Container className="space-y-12 py-12 sm:py-16">
      <PageHeroSection
        eyebrow="Visuals"
        title={galleryPageContent.title}
        description={galleryPageContent.intro}
      />

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <Card className="flex h-full flex-col gap-4 overflow-hidden p-0">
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

      <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
        <Button href="/contact" variant="primary" className="w-full sm:w-auto">
          Discuss a shoot
        </Button>
        <Button href="/services" variant="outline" className="w-full sm:w-auto">
          View services
        </Button>
      </div>
    </Container>
  );
}
