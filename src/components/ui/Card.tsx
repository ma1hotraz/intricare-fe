import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  padded?: boolean;
  bordered?: boolean;
};

export function Card({ className, padded = true, bordered = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-none)] bg-[var(--color-surface)]",
        bordered && "workflow-card-border rounded-[var(--radius-lg)]",
        padded && "p-[25px]",
        className,
      )}
      {...props}
    />
  );
}
