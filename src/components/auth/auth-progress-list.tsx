import { cn } from "../../lib/cn";
import type { AuthProgressStep } from "./auth.types";

export type AuthProgressListProps = {
  steps: readonly AuthProgressStep[];
  className?: string;
};

export function AuthProgressList({ steps, className }: AuthProgressListProps) {
  return (
    <ol className={cn("af-auth-progress-list", className)}>
      {steps.map((step, index) => (
        <li key={step.label}>
          <span className="af-auth-progress-num" aria-hidden="true">
            {index + 1}
          </span>
          <span>{step.label}</span>
        </li>
      ))}
    </ol>
  );
}
