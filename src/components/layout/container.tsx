import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export type ContainerSize = "default" | "narrow" | "marketing";

const sizeClasses: Record<ContainerSize, string> = {
  default: "max-w-5xl",
  narrow: "max-w-3xl",
  marketing: "max-w-[1180px]",
};

export type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  size?: ContainerSize;
};

/** Centered page width + horizontal padding. Pair with `Section` for full-width bands. */
export function Container({
  size = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  const isMarketing = size === "marketing";

  return (
    <div
      className={cn(
        isMarketing
          ? "ms-4 me-auto w-[min(1180px,calc(100%-2rem))]"
          : cn("mx-auto w-full px-4 sm:px-6", sizeClasses[size]),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
