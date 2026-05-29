import { faqPageContent } from "@/content/faqs/faqs.content";
import { Container } from "@/components/layout/container";
import { MarketingCtaSection } from "@/components/sections/marketing-cta-section";
import { PageHeroSection } from "@/components/sections/page-hero-section";
import { getFaqs } from "@/features/faq/data/get-faqs";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: faqPageContent.title,
  description: faqPageContent.intro,
  pathname: "/faq",
});

export default function FaqPage() {
  const items = getFaqs();

  return (
    <Container size="narrow" className="space-y-12 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={faqPageContent.eyebrow}
        title={faqPageContent.title}
        description={faqPageContent.intro}
      />

      <section aria-labelledby="faq-list-heading">
        <h2 id="faq-list-heading" className="sr-only">
          Frequently asked questions
        </h2>
        <div className="space-y-3">
          {items.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-border bg-surface px-4 py-3 shadow-sm open:bg-surface-muted/40"
            >
              <summary className="cursor-pointer list-none text-base font-semibold text-foreground marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-3">
                  {faq.question}
                  <span
                    className="text-muted-foreground transition group-open:rotate-180"
                    aria-hidden
                  >
                    ▾
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <MarketingCtaSection
        layout="stack"
        titleId="faq-cta-heading"
        title={faqPageContent.ctaTitle}
        body={faqPageContent.ctaBody}
        ctaHref="/contact"
        ctaLabel="Contact"
      />

      <p className="text-xs text-muted-foreground">
        FAQs use the native details/summary pattern—no extra client bundle.
      </p>
    </Container>
  );
}
