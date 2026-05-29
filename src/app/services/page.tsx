import Link from "next/link";
import { servicesPageContent } from "@/content/pages/services.content";
import { Container } from "@/components/layout/container";
import { MarketingCtaSection } from "@/components/sections/marketing-cta-section";
import { PageHeroSection } from "@/components/sections/page-hero-section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getServices } from "@/features/services/data/get-services";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: servicesPageContent.title,
  description: servicesPageContent.intro,
  pathname: "/services",
});

export default function ServicesPage() {
  const services = getServices();

  return (
    <Container className="space-y-12 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={servicesPageContent.eyebrow}
        title={servicesPageContent.title}
        description={servicesPageContent.intro}
      />

      <section aria-labelledby="services-list-heading">
        <h2 id="services-list-heading" className="sr-only">
          Service offerings
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <li key={service.slug}>
              <Card className="flex h-full flex-col justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-foreground underline-offset-4 hover:underline"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                </div>
                <Button href={`/services/${service.slug}`} variant="outline">
                  View details
                </Button>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <MarketingCtaSection
        titleId="services-cta-heading"
        title={servicesPageContent.ctaTitle}
        body={servicesPageContent.ctaBody}
        ctaHref="/contact"
        ctaLabel="Contact"
      />
    </Container>
  );
}
