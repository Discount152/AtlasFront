import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { defaultSeoConfig } from "@/config/seo.config";
import { getServiceBySlug } from "@/features/services/data/get-service-by-slug";
import { getServices } from "@/features/services/data/get-services";
import { buildPageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getServices().map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildPageMetadata({
      title: "Service",
      description: defaultSeoConfig.defaultDescription,
      pathname: `/services/${slug}`,
    });
  }

  return buildPageMetadata({
    title: service.title,
    description: service.description,
    pathname: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/services" className="hover:text-foreground">
              Services
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground">{service.title}</li>
        </ol>
      </nav>

      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {service.title}
        </h1>
        <p className="text-lg text-muted-foreground">{service.description}</p>
      </header>

      <Card>
        <h2 className="text-lg font-semibold text-foreground">What you get</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Sprint 002 uses static TypeScript content for this service. Replace
          copy per client, or swap the data helper for a CMS adapter when that
          module ships.
        </p>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button href="/contact" variant="primary">
          Book this engagement
        </Button>
        <Button href="/services" variant="outline">
          Back to services
        </Button>
      </div>
    </div>
  );
}
