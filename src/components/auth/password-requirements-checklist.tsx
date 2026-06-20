import { cn } from "../../lib/cn";

export type PasswordRequirementsChecklistProps = {
  items: readonly string[];
  id?: string;
  className?: string;
};

export function PasswordRequirementsChecklist({
  items,
  id,
  className,
}: PasswordRequirementsChecklistProps) {
  return (
    <ul
      id={id}
      className={cn("af-auth-requirements", className)}
      aria-label="Password requirements"
    >
      {items.map((item) => (
        <li key={item}>
          <span className="af-auth-requirements-check" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
