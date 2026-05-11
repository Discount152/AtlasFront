import type { HomeNextSteps } from "@/content/pages/home.content";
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
    <section
      className={cn("bg-background px-4 py-16 sm:px-6 sm:py-20", className)}
    >
      <div className="mx-auto max-w-3xl space-y-4 text-center sm:text-left">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          {nextSteps.title}
        </h2>
        <p className="text-lg text-muted-foreground">{nextSteps.body}</p>
      </div>
    </section>
  );
}
