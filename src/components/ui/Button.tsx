import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "ghost" | "surface" | "secondary" | "outline";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  icon?: ReactNode;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[image:var(--gradient-primary)] text-[var(--color-white)] shadow-none hover:brightness-[0.98]",
  ghost:
    "bg-transparent text-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]",
  surface:
    "bg-[var(--color-surface-control)] text-[var(--color-text-heading)] hover:brightness-95",
  secondary:
    "bg-[#e9e9ea] text-[#9794a8] hover:brightness-95",
  outline:
    "border border-[var(--color-border-input)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)]",
};

export function Button({
  className,
  variant = "primary",
  icon,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-[var(--button-height)] items-center justify-center gap-[var(--space-4)] rounded-[var(--radius-sm)] px-[23px] text-[var(--font-size-sm)] font-[var(--font-weight-medium)] leading-[var(--line-height-button)] tracking-[0.4px] transition disabled:pointer-events-none disabled:bg-none disabled:bg-[#3664EE] disabled:!text-white disabled:opacity-65 disabled:shadow-[inset_0px_4px_8.4px_rgba(38,137,242,0.42)]",
        variants[variant],
        className,
      )}
      {...props}
    >
      {icon ? (
        <span className="grid size-[18px] place-items-center">{icon}</span>
      ) : null}
      {children}
    </button>
  );
}
