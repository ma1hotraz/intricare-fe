import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function CheckboxMark({ checked = false, className }: { checked?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "grid size-[18px] place-items-center rounded-[3px] border border-[#d5d4dc] bg-white",
        checked && "border-[var(--color-primary)] bg-[var(--color-primary)] text-white",
        className,
      )}
    >
      {checked ? <Check size={13} strokeWidth={2.5} /> : null}
    </span>
  );
}
