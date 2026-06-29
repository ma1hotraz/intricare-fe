"use client";

import { useState, type ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { cn } from "@/lib/utils";

type DashboardShellProps = {
  children: ReactNode;
  title?: string;
  parent?: string;
  className?: string;
};

export function DashboardShell({ children, title = "Campaign", parent, className }: DashboardShellProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[var(--color-body-bg)]">
      <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <div className="min-h-screen lg:pl-[var(--sidebar-width)] pl-0">
        <div className="px-[var(--content-gutter)] py-[15px]">
          <Topbar title={title} parent={parent} onMenuToggle={() => setIsMenuOpen(!isMenuOpen)} />
          <main className={cn("mt-[21px]", className)}>{children}</main>
        </div>
      </div>
    </div>
  );
}
