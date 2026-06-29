"use client";

import Image from "next/image";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  LayoutGrid,
  LogOut,
  Megaphone,
  Moon,
  PanelRightClose,
  Rocket,
  Settings,
  Sun,
  UserSearch,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type SidebarProps = { 
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
};

const navItems = [
  { href: "/", label: "Campaign", icon: Megaphone, match: ["/", "/campaigns"] },
  { href: "/workflow", label: "Workflow Mode", icon: LayoutGrid, match: ["/workflow"] },
  { href: "/campaign-type", label: "Create Campaign", icon: Rocket, match: ["/campaign-type", "/campaign-type/selected", "/upload-csv", "/mapping", "/sender-profiles"] },
  { href: "/lookalike/selected", label: "Lookalikes", icon: UserSearch, match: ["/lookalike"] },
  { href: "/settings", label: "Settings", icon: Settings, match: ["/settings"] },
  { href: "/stats", label: "Stats", icon: BarChart3, match: ["/stats"] },
];

function BrandMark() {
  return (
    <Image src="/assets/logo.svg" alt="Frontend Task" width={26} height={26} className="h-[25.44px] w-[25.44px] object-contain" />
  );
}

export function Avatar({ size = 46 }: { size?: 38 | 46 | 32 }) {
  const dotSize = size === 38 ? "size-[11px]" : size === 32 ? "size-[9px]" : "size-[13.32px]";
  const borderSize = size === 38 ? "border-[2px]" : size === 32 ? "border-[1.5px]" : "border-[2.5px]";
  return (
    <div
      className="relative shrink-0 overflow-visible rounded-full bg-[#7367F0]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Image src="/assets/mypic.png" alt="" width={size} height={size} className="h-full w-full rounded-full object-cover" />
      <span className={cn("absolute bottom-0 right-0 block rounded-full border-white bg-[#28C76F]", dotSize, borderSize)} />
    </div>
  );
}

export function Sidebar({ className, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-[260px] flex-col bg-white px-[13px] py-[25px] border-r border-[var(--color-border-soft)] shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:flex lg:shadow-none",
          isOpen ? "flex translate-x-0" : "hidden -translate-x-full",
          className,
        )}
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-[var(--space-1)]">
            <BrandMark />
            <span className="text-[var(--font-size-lg)] font-[600] leading-[24px] text-[#00002B]">
              Frontend Task
            </span>
          </Link>
          <button 
            type="button" 
            onClick={onClose}
            aria-label="Close sidebar" 
            className="lg:hidden grid size-[28px] place-items-center text-[var(--color-text-secondary)] border border-[#D8D6DE] rounded-[6px] hover:bg-[#F8F7FA]"
          >
            <PanelRightClose size={18} strokeWidth={1.8} />
          </button>
        </div>

        <nav className="mt-[36px] space-y-[11px]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.match.some((match) => match === "/" ? pathname === "/" || pathname === "/campaigns" : pathname.startsWith(match));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex h-[42px] items-center gap-[var(--space-4)] rounded-[var(--radius-xs)] px-[18px] text-[var(--font-size-md)] font-[var(--font-weight-medium)] leading-[var(--line-height-md)] transition",
                  active
                    ? "bg-[image:var(--gradient-primary)] !text-white"
                    : "text-[var(--color-text-body)] hover:bg-[var(--color-surface-muted)]",
                )}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-[10px]">
          <div className="w-[234px] h-[130px] bg-[#F4F5F8] rounded-[8px] p-[12px] flex flex-col justify-between mx-auto">
            <div className="flex items-center gap-[12px]">
              <Avatar />
              <div className="min-w-0 flex-1">
                <p className="m-0 truncate text-[14px] font-[400] leading-[21px] text-[#1F1E23]">John Doe</p>
                <p className="m-0 text-[12px] font-[400] leading-[18px] text-[#727273]">Admin</p>
              </div>
              <Button variant="surface" aria-label="Log out" className="size-[32.55px] rounded-[5px] bg-[#e1e7f1] p-0 text-[#52687e] shrink-0">
                <LogOut size={20.55} strokeWidth={1.8} />
              </Button>
            </div>
            <div>
              <p className="m-0 text-[12px] font-[400] leading-[18px] text-[#727273]">Email</p>
              <p className="m-0 text-[14px] font-[400] leading-[21px] text-[#44424D]">johndoe@gmail.com</p>
            </div>
          </div>

          <div className="flex h-[49px] items-center rounded-[var(--radius-pill)] bg-[var(--color-surface-muted)] p-[var(--space-1)]">
            <button type="button" className="flex h-[41px] flex-1 items-center justify-center gap-[var(--space-4)] rounded-[var(--radius-pill)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]">
              <Sun size={20.55} strokeWidth={1.8} />
              <span className="text-[var(--font-size-sm)] font-[var(--font-weight-medium)] leading-[var(--line-height-sm)]">Light</span>
            </button>
            <button type="button" className="flex h-[41px] flex-1 items-center justify-center gap-[var(--space-4)] rounded-[var(--radius-xs)] text-[var(--color-text-secondary)]">
              <Moon size={20.55} strokeWidth={1.8} />
              <span className="text-[var(--font-size-sm)] font-[var(--font-weight-medium)] leading-[var(--line-height-sm)]">Dark</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
