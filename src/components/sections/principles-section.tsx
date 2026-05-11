import type { HomePrinciples } from "@/content/pages/home.content";
import { cn } from "@/lib/cn";

type PrinciplesSectionProps = {
  principles: HomePrinciples;
  className?: string;
};

export function PrinciplesSection({
  principles,
  className,
}: PrinciplesSectionProps) {
  return (
    <section
      className={cn("bg-background px-4 py-16 sm:px-6 sm:py-20", className)}
    >
      <div className="mx-auto max-w-5xl space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            {principles.title}
          </h2>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {principles.items.map((item) => (
            <li
              key={item.title}
              className="rounded-xl border border-border bg-surface p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
