import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type AuthMethodDividerProps = {
  label?: string;
  className?: string;
};

export function AuthMethodDivider({
  label = "or",
  className,
}: AuthMethodDividerProps) {
  return (
    <div className={cn("af-auth-method-divider", className)} role="separator">
      {label}
    </div>
  );
}

export type AuthMethodStackProps = {
  children: ReactNode;
  className?: string;
};

export function AuthMethodStack({ children, className }: AuthMethodStackProps) {
  return <div className={cn("af-auth-method-stack", className)}>{children}</div>;
}
