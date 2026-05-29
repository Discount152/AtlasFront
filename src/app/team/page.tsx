import { MarketingCtaSection } from "@/components/sections/marketing-cta-section";
import { PageHeroSection } from "@/components/sections/page-hero-section";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { teamPageContent } from "@/content/pages/team.content";
import { getTeamMembers } from "@/features/team/data/get-team-members";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: teamPageContent.title,
  description: teamPageContent.description,
  pathname: "/team",
});

export default function TeamPage() {
  const members = getTeamMembers();

  return (
    <Container className="space-y-12 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={teamPageContent.eyebrow}
        title={teamPageContent.title}
        description={teamPageContent.intro}
      />

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <li key={member.id}>
            <Card className="flex h-full flex-col gap-4">
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  {member.name}
                </h2>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {member.bio}
              </p>
              {member.specialties && member.specialties.length > 0 ? (
                <div className="mt-auto flex flex-wrap gap-2">
                  {member.specialties.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              ) : null}
            </Card>
          </li>
        ))}
      </ul>

      <MarketingCtaSection
        titleId="team-page-cta"
        title={teamPageContent.ctaTitle}
        body={teamPageContent.ctaBody}
        ctaHref={teamPageContent.ctaHref}
        ctaLabel={teamPageContent.ctaLabel}
      />
    </Container>
  );
}
