import Link from "next/link";
import { servicesPageContent } from "@/content/pages/services.content";
import { Badge } from "@/components/ui/badge";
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
    <div className="mx-auto max-w-5xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
      <header className="space-y-4">
        <Badge>Modules</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {servicesPageContent.title}
        </h1>
        <p className="max-w-3xl text-lg text-muted-foreground">
          {servicesPageContent.intro}
        </p>
      </header>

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

      <section
        className="rounded-2xl border border-border bg-surface-muted/40 p-8 sm:p-10"
        aria-labelledby="services-cta-heading"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <h2
              id="services-cta-heading"
              className="text-2xl font-semibold text-foreground"
            >
              {servicesPageContent.ctaTitle}
            </h2>
            <p className="max-w-xl text-muted-foreground">
              {servicesPageContent.ctaBody}
            </p>
          </div>
          <Button href="/contact" variant="primary">
            Contact
          </Button>
        </div>
      </section>
    </div>
  );
}
