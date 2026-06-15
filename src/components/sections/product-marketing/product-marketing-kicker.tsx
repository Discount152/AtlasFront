import { cn } from "../../../lib/cn";

export type ProductMarketingKickerProps = {
  children: string;
  /** When true, renders the accent line before the label (hero + section kickers). */
  withAccentLine?: boolean;
  className?: string;
};

export function ProductMarketingKicker({
  children,
  withAccentLine = true,
  className,
}: ProductMarketingKickerProps) {
  return (
    <p
      className={cn(
        withAccentLine ? "af-marketing-kicker" : "af-marketing-kicker-plain",
        className,
      )}
    >
      {children}
    </p>
  );
}
