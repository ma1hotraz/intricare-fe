import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export function Input({ className, leftIcon, rightIcon, ...props }: InputProps) {
  return (
    <label
      className={cn(
        "flex h-[var(--input-height)] items-center gap-[var(--space-5)] rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface)] px-[13px] text-[var(--color-text-secondary)]",
        className,
      )}
    >
      {leftIcon ? (
        <span className="grid size-[18px] shrink-0 place-items-center text-[var(--color-icon)]">
          {leftIcon}
        </span>
      ) : null}
      <input
        className="h-full min-w-0 flex-1 bg-transparent text-[var(--font-size-xs)] leading-[var(--line-height-md)] text-[var(--color-text-secondary)] outline-none placeholder:text-[var(--color-text-muted)]"
        {...props}
      />
      {rightIcon ? (
        <span className="grid size-[18px] shrink-0 place-items-center text-[var(--color-icon)]">
          {rightIcon}
        </span>
      ) : null}
    </label>
  );
}
