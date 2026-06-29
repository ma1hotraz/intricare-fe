import { ChevronRight, Home, Menu } from "lucide-react";
import { Avatar } from "@/components/layout/Sidebar";
import { cn } from "@/lib/utils";

type TopbarProps = {
  title?: string;
  parent?: string;
  className?: string;
  onMenuToggle?: () => void;
};

export function Topbar({ title = "Campaign", parent, className, onMenuToggle }: TopbarProps) {
  return (
    <header
      className={cn(
        "flex h-[var(--topbar-height)] items-center justify-between rounded-[var(--radius-md)] bg-[var(--color-surface)] px-[15px] sm:px-[25px] shadow-[var(--shadow-topbar)]",
        className,
      )}
    >
      <div className="flex items-center gap-[8px] sm:gap-[12px] min-w-0">
        <button 
          type="button" 
          onClick={onMenuToggle} 
          aria-label="Toggle menu"
          className="lg:hidden grid size-[32px] place-items-center rounded-[6px] border border-[#D8D6DE] text-[#5E5873] hover:bg-[#F8F7FA] shrink-0"
        >
          <Menu size={20} />
        </button>
        <nav className="flex items-center gap-[var(--space-3)] text-[var(--color-text-body)] min-w-0">
          {parent ? (
            <>
              <span className="text-[16px] sm:text-[20px] leading-[24px] text-[var(--color-primary)] truncate">{parent}</span>
              <ChevronRight size={14} strokeWidth={2.1} className="shrink-0" />
              <span className="text-[16px] sm:text-[20px] leading-[24px] text-[#2f3b52] truncate">{title}</span>
            </>
          ) : (
            <>
              <Home size={14} strokeWidth={2.1} className="text-[var(--color-primary)] shrink-0" />
              <ChevronRight size={14} strokeWidth={2.1} className="shrink-0" />
              <span className="text-[var(--font-size-sm)] leading-[var(--line-height-sm)] truncate">{title}</span>
            </>
          )}
        </nav>
      </div>

      <div className="flex items-center gap-[var(--space-6)] shrink-0">
        <div className="text-right sm:block hidden">
          <p className="m-0 text-[14px] font-[400] leading-[21px] text-[#6E6B7B]">John Doe</p>
          <p className="m-0 text-[12px] font-[400] leading-[18px] text-[#B9B9C3]">Admin</p>
        </div>
        <Avatar size={38} />
      </div>
    </header>
  );
}
