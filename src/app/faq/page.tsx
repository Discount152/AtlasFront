import { faqPageContent } from "@/content/faqs/faqs.content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
    <div className="mx-auto max-w-3xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <header className="space-y-4">
        <Badge>Answers</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {faqPageContent.title}
        </h1>
        <p className="text-lg text-muted-foreground">{faqPageContent.intro}</p>
      </header>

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

      <section
        className="rounded-2xl border border-border bg-surface-muted/40 p-8"
        aria-labelledby="faq-cta-heading"
      >
        <div className="space-y-4">
          <h2
            id="faq-cta-heading"
            className="text-xl font-semibold text-foreground"
          >
            {faqPageContent.ctaTitle}
          </h2>
          <p className="text-muted-foreground">{faqPageContent.ctaBody}</p>
          <Button href="/contact" variant="primary">
            Contact
          </Button>
        </div>
      </section>

      <p className="text-xs text-muted-foreground">
        FAQs use the native details/summary pattern—no extra client bundle for Sprint
        002.
      </p>
    </div>
  );
}
