import { FaqAccordionItem } from "./faq-accordion-item";
import type { Faq } from "../types/faq.types";
import { cn } from "../../../lib/cn";

export type FaqListProps = {
  faqs: readonly Faq[];
  className?: string;
};

export function FaqList({ faqs, className }: FaqListProps) {
  if (faqs.length === 0) {
    return (
      <p className={cn("text-sm text-muted-foreground", className)}>
        Frequently asked questions will appear here once content is added.
      </p>
    );
  }

  return (
    <div className={cn("space-y-3", className)}>
      {faqs.map((faq) => (
        <FaqAccordionItem key={faq.question} faq={faq} />
      ))}
    </div>
  );
}
