import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "blue" | "green" | "gray" | "orange" | "red";

const tones: Record<BadgeTone, string> = {
  blue: "bg-[var(--color-primary-soft)] text-[var(--color-primary)]",
  green: "bg-[var(--color-success-soft)] text-[#24a66a]",
  gray: "bg-[#f2f2f4] text-[var(--color-text-body)]",
  orange: "bg-[#fff1dc] text-[#ff9f43]",
  red: "bg-[#ffe5e5] text-[var(--color-danger)]",
};

export function Badge({ className, tone = "blue", ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex h-[22px] items-center justify-center rounded-[var(--radius-xs)] px-[8px] text-[12px] font-[var(--font-weight-medium)] leading-none",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
