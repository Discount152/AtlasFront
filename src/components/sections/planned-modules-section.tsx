import { featuresConfig } from "@/config/features.config";
import type { Service } from "@/features/services/types/service.types";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";

type PlannedModulesSectionProps = {
  title: string;
  description: string;
  sampleServices: Service[];
  className?: string;
};

const moduleLabels: Record<keyof typeof featuresConfig, string> = {
  services: "Services",
  gallery: "Gallery",
  faq: "FAQ",
  testimonials: "Testimonials",
  team: "Team",
  contact: "Contact",
  blog: "Blog",
  booking: "Booking",
  commerce: "Commerce",
  admin: "Admin / backoffice",
};

export function PlannedModulesSection({
  title,
  description,
  sampleServices,
  className,
}: PlannedModulesSectionProps) {
  const activeModules = (
    Object.entries(featuresConfig) as [keyof typeof featuresConfig, boolean][]
  ).filter(([, enabled]) => enabled);

  const reservedModules = (
    Object.entries(featuresConfig) as [keyof typeof featuresConfig, boolean][]
  ).filter(([, enabled]) => !enabled);

  return (
    <Section spacing="lg" tone="muted" className={cn(className)}>
      <Container className="space-y-10">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground">{description}</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <Card className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-primary">
              Active in roadmap
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {activeModules.map(([key]) => (
                <li key={key} className="flex items-center gap-2">
                  <span
                    className="inline-block size-2 rounded-full bg-success"
                    aria-hidden
                  />
                  <span className="text-foreground">{moduleLabels[key]}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Reserved for later sprints
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {reservedModules.map(([key]) => (
                <li key={key} className="flex items-center gap-2">
                  <span
                    className="inline-block size-2 rounded-full bg-muted"
                    aria-hidden
                  />
                  <span>{moduleLabels[key]}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <Card className="border-dashed border-border-strong bg-surface-elevated">
          <h3 className="text-sm font-semibold text-foreground">
            Services module preview (data helpers)
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Pulled via{" "}
            <code className="font-mono text-foreground">getServices()</code> to
            prove content → helper wiring without duplicating copy.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-foreground">
            {sampleServices.map((service) => (
              <li key={service.slug}>
                <span className="font-medium">{service.title}</span>
                <span className="text-muted-foreground"> — {service.slug}</span>
              </li>
            ))}
          </ul>
        </Card>
      </Container>
    </Section>
  );
}
