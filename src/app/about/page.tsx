import { aboutContent } from "@/content/pages/about.content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: aboutContent.title,
  description: aboutContent.intro,
  pathname: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
      <header className="space-y-4">
        <Badge>AtlasFront</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {aboutContent.title}
        </h1>
        <p className="max-w-3xl text-lg text-muted-foreground">
          {aboutContent.intro}
        </p>
      </header>

      <section className="space-y-6" aria-labelledby="values-heading">
        <h2
          id="values-heading"
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          {aboutContent.valuesTitle}
        </h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {aboutContent.highlights.map((item) => (
            <li key={item}>
              <Card className="h-full">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="rounded-2xl border border-border bg-surface-muted/40 p-8 sm:p-10"
        aria-labelledby="about-cta-heading"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2
              id="about-cta-heading"
              className="text-2xl font-semibold text-foreground"
            >
              {aboutContent.cta.title}
            </h2>
            <p className="max-w-xl text-muted-foreground">
              {aboutContent.cta.body}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={aboutContent.cta.primaryHref} variant="primary">
              {aboutContent.cta.primaryLabel}
            </Button>
            <Button href={aboutContent.cta.secondaryHref} variant="outline">
              {aboutContent.cta.secondaryLabel}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
