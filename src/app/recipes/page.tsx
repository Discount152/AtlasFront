import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHeroSection } from "@/components/sections/page-hero-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { recipesIndexContent } from "@/content/pages/recipes-index.content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Homepage Recipe Previews",
  description:
    "Browse AtlasFront homepage recipe previews and choose a manual client-fork starting point.",
  pathname: "/recipes",
});

/** Framework/reference discovery — not a client site or production homepage. */
export default function RecipesIndexPage() {
  const {
    eyebrow,
    title,
    intro,
    manualNote,
    configNote,
    frameworkNote,
    comparisonTitle,
    comparisonSummary,
    guidanceTitle,
    guidanceDocs,
    recipes,
  } = recipesIndexContent;

  return (
    <Container className="space-y-12 py-12 sm:py-16">
      <PageHeroSection eyebrow={eyebrow} title={title} description={intro} />

      <section className="space-y-4" aria-labelledby="recipes-manual-note">
        <h2 id="recipes-manual-note" className="sr-only">
          Manual adoption notes
        </h2>
        <Card className="space-y-3 border-dashed">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {manualNote}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {configNote}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {frameworkNote}
          </p>
        </Card>
      </section>

      <section className="space-y-6" aria-labelledby="recipes-grid-heading">
        <h2
          id="recipes-grid-heading"
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          Available recipes
        </h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {recipes.map((recipe) => (
            <li key={recipe.id}>
              <Card className="flex h-full flex-col gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {recipe.label}
                    </h3>
                    <Badge>{recipe.id}</Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {recipe.description}
                  </p>
                </div>
                <dl className="space-y-2 text-sm">
                  <div>
                    <dt className="font-medium text-foreground">Best for</dt>
                    <dd className="text-muted-foreground">{recipe.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Homepage emphasis
                    </dt>
                    <dd className="text-muted-foreground">
                      {recipe.homepageEmphasis}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Adoption note
                    </dt>
                    <dd className="text-muted-foreground">
                      {recipe.adoptionNote}
                    </dd>
                  </div>
                </dl>
                <div className="mt-auto pt-2">
                  <Button href={recipe.previewHref} variant="outline">
                    Preview {recipe.label}
                  </Button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4" aria-labelledby="recipes-comparison-heading">
        <h2
          id="recipes-comparison-heading"
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          {comparisonTitle}
        </h2>
        <Card>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {comparisonSummary}
          </p>
        </Card>
      </section>

      <section className="space-y-4" aria-labelledby="recipes-guidance-heading">
        <h2
          id="recipes-guidance-heading"
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          {guidanceTitle}
        </h2>
        <ul className="space-y-3">
          {guidanceDocs.map((doc) => (
            <li key={doc.path}>
              <Card className="text-sm leading-relaxed text-muted-foreground">
                <code className="text-foreground">{doc.path}</code>
                {" — "}
                {doc.label}
              </Card>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground">
          Docs are repository files — not rendered in-app. See also{" "}
          <Link href="/" className="text-foreground underline underline-offset-4">
            /
          </Link>{" "}
          for the framework/reference homepage.
        </p>
      </section>
    </Container>
  );
}
