import { contactPageContent } from "@/content/pages/contact.content";
import { ContactForm } from "@/features/contact/components/contact-form";
import { Container } from "@/components/layout/container";
import { PageHeroSection } from "@/components/sections/page-hero-section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/config/site.config";
import { getContactPageContent } from "@/features/contact/data/get-contact-page-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: contactPageContent.title,
  description: contactPageContent.intro,
  pathname: "/contact",
});

export default function ContactPage() {
  const content = getContactPageContent();

  return (
    <Container className="space-y-12 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.intro}
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Studio</h2>
          <dl className="space-y-3 text-sm text-muted-foreground">
            <div>
              <dt className="font-medium text-foreground">Legal name</dt>
              <dd>{siteConfig.business.legalName}</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Email</dt>
              <dd>
                <a
                  href={`mailto:${siteConfig.business.email}`}
                  className="text-primary underline-offset-4 hover:underline"
                >
                  {siteConfig.business.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Phone</dt>
              <dd>
                <a
                  href={`tel:${siteConfig.business.phone.replace(/[^\d+]/g, "")}`}
                  className="text-primary underline-offset-4 hover:underline"
                >
                  {siteConfig.business.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Address</dt>
              <dd>
                {siteConfig.business.addressLine}
                <br />
                {siteConfig.business.city}, {siteConfig.business.region}{" "}
                {siteConfig.business.postalCode}
                <br />
                {siteConfig.business.country}
              </dd>
            </div>
          </dl>
          <p className="text-sm text-muted-foreground">{content.officeNote}</p>
          <Button href="/services" variant="outline">
            View services
          </Button>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-foreground">
            Project form
          </h2>
          <div className="mt-4">
            <ContactForm
              labels={content.formLabels}
              formNote={content.formNote}
            />
          </div>
        </Card>
      </div>
    </Container>
  );
}
