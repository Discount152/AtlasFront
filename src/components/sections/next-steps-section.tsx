import type { HomeNextSteps } from "@/content/pages/home.content";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/cn";

type NextStepsSectionProps = {
  nextSteps: HomeNextSteps;
  className?: string;
};

export function NextStepsSection({
  nextSteps,
  className,
}: NextStepsSectionProps) {
  return (
    <Section spacing="lg" tone="default" className={cn(className)}>
      <Container size="narrow" className="space-y-4 text-center sm:text-left">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          {nextSteps.title}
        </h2>
        <p className="text-lg text-muted-foreground">{nextSteps.body}</p>
      </Container>
    </Section>
  );
}
