import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type AuthFormCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function AuthFormCard({
  title,
  description,
  children,
  className,
}: AuthFormCardProps) {
  return (
    <article className={cn("af-auth-form-card", className)}>
      <h1 className="af-auth-form-card-title">{title}</h1>
      {description ? (
        <p className="af-auth-form-card-description">{description}</p>
      ) : null}
      {children}
    </article>
  );
}
