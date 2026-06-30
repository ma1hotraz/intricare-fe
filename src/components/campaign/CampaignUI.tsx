"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import {
  BarChart3,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  ArrowUpRight,
  CloudDownload,
  FileSpreadsheet,
  Grip,
  List,
  Mail,
  Megaphone,
  MoreVertical,
  Plus,
  Rocket,
  Search,
  Send,
  Settings,
  Trash2,
  Upload,
  UserRound,
  UserRoundSearch,
  Wand2,
  Pause,
  SquarePen,
  Zap,
  MessageCircle,
  CornerUpRight,
  ExternalLink,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Avatar } from "@/components/layout/Sidebar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CheckboxMark } from "@/components/ui/CheckboxMark";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { ReplyAnalysisMeter } from "./ReplyAnalysisMeter";

export type StepName = "target" | "sender" | "settings" | "stats";

type ImportMethod = "linkedin" | "csv" | "lookalike" | "webhook";

function PrimaryLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-[38px] min-w-[79px] items-center justify-center rounded-[5px] bg-[image:var(--gradient-primary)] px-[23px] text-[14px] font-medium leading-[17px] tracking-[0.4px] !text-white",
        className,
      )}
    >
      {children}
    </Link>
  );
}

function PrimaryButton({ children, disabled, onClick, className }: { children: React.ReactNode; disabled?: boolean; onClick?: () => void; className?: string }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex h-[38px] min-w-[79px] items-center justify-center rounded-[5px] bg-[image:var(--gradient-primary)] px-[23px] text-center text-[14px] font-medium leading-[17px] tracking-[0.4px] !text-white disabled:bg-none disabled:bg-[#3664EE] disabled:!text-white disabled:opacity-65 disabled:shadow-[inset_0px_4px_8.4px_rgba(38,137,242,0.42)]",
        className,
      )}
    >
      {children}
    </button>
  );
}

function PreviousIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M4.35 7.05H10.15C11.28 7.05 12.2 6.13 12.2 5V2.65" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.35 7.05L6.55 4.85M4.35 7.05L6.55 9.25" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SecondaryLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-[38px] items-center justify-center rounded-[5px] bg-[#e8e8e9] px-[23px] text-[14px] font-medium leading-[17px] text-[#918fa2]",
        className,
      )}
    >
      {children}
    </Link>
  );
}

function CloseButton({ href }: { href: string }) {
  return (
    <Link
      href={href}
      aria-label="Close"
      className="grid size-[24px] place-items-center text-[#64748B]"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 9L15 15M15 9L9 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </Link>
  );
}

export function ShellCard({ children, className, tall = false }: { children: React.ReactNode; className?: string; tall?: boolean }) {
  return (
    <Card
      className={cn(
        "relative min-h-[957px] overflow-visible bg-white",
        tall && "min-h-[1066px]",
        "max-[900px]:min-h-auto max-[900px]:overflow-x-auto",
        className,
      )}
      padded={false}
    >
      {children}
    </Card>
  );
}

export function WorkflowShell({
  children,
  active = "target",
  title = "Advance Campaign",
  topbarTitle,
  cardClassName,
}: {
  children: React.ReactNode;
  active?: StepName;
  title?: string;
  topbarTitle?: string;
  cardClassName?: string;
}) {
  return (
    <DashboardShell parent="Campaign" title={topbarTitle ?? title}>
      <ShellCard className={cardClassName}>
        <div className="px-[25px] pt-[15px] max-[900px]:min-w-[1080px]">
          <StepNav active={active} />
        </div>
        <div className="max-[900px]:min-w-[1080px]">{children}</div>
      </ShellCard>
    </DashboardShell>
  );
}

const steps: { key: StepName; label: string; icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>; href: string; width: string }[] = [
  { key: "target", label: "Define Target Audience", icon: List, href: "/campaign-type", width: "215px" },
  { key: "sender", label: "Sender Profiles", icon: UserRoundSearch, href: "/sender-profiles", width: "156px" },
  { key: "settings", label: "Settings", icon: Settings, href: "/settings", width: "106px" },
  { key: "stats", label: "Stats", icon: BarChart3, href: "/stats", width: "84px" },
];

const stepOrder: StepName[] = ["target", "sender", "settings", "stats"];

export function StepNav({ active = "target" }: { active?: StepName }) {
  const activeIndex = stepOrder.indexOf(active);
  return (
    <div className="workflow-card-border flex h-[62px] items-center rounded-[6px]">
      <div className="ml-[16px] flex h-[38px] items-center gap-[34px]">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = step.key === active;
          const isComplete = index < activeIndex;
          return (
            <Fragment key={step.key}>
              <Link
                href={step.href}
                className="flex h-[38px] shrink-0 items-center justify-center gap-[8px]"
                style={{ width: step.width }}
              >
                <span
                  className={cn(
                    "grid size-[38px] shrink-0 place-items-center rounded-[5px]",
                    isActive && "bg-[var(--color-primary)] text-white",
                    isComplete && "bg-[#dce6ff] text-[var(--color-primary)]",
                    !isActive && !isComplete && "bg-[#e9e9ea] text-[#566277]",
                  )}
                >
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <span className="text-[15px] font-[500] leading-[21px] text-[#444050]">{step.label}</span>
              </Link>
              {index < steps.length - 1 ? <ChevronRight className="size-[22px] shrink-0 text-[#6E6B7B]" size={22} strokeWidth={1.8} /> : null}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

export function SectionHeader({ title, step, complete = false, className }: { title: string; step?: string; complete?: boolean; className?: string }) {
  return (
    <div className={cn("relative flex h-[51px] items-center justify-between rounded-[6px] border border-[var(--color-border-soft)] bg-white px-[12px]", className)}>
      <div className="flex items-center gap-[10px]">
        <span className="text-[15px] font-[500] text-[#444050]">{title}</span>
        {step ? <Badge tone="gray" className="h-[23px] px-[12px] text-[12px] font-[600]">{step}</Badge> : null}
      </div>
      <ChevronDown className="rotate-180 text-[#666b7a]" size={18} />
      <span className={cn("absolute left-[-25px] top-1/2 grid size-[14px] -translate-y-1/2 place-items-center rounded-full border-2 bg-white", complete ? "border-[var(--color-success)] bg-[var(--color-success)] text-white" : "border-[var(--color-primary)]")}>{complete ? <Check size={9} strokeWidth={3} /> : null}</span>
    </div>
  );
}

export function WorkflowRail({ children }: { children: React.ReactNode }) {
  return <div className="relative ml-[24px] mt-[26px] border-l-2 border-[#e5edff] pl-[17px] pr-[68px]">{children}</div>;
}

function IntegrationLogo({ kind }: { kind: "zapier" | "n8n" | "webhooks" }) {
  const config = {
    zapier: { text: "zapier", icon: "✱", color: "#ff4f00", bg: "#fff7f1" },
    n8n: { text: "n8n", icon: "●●", color: "#e83c82", bg: "#fff0f6" },
    webhooks: { text: "webhooks", icon: "⌁", color: "#52687e", bg: "#f3f6fb" },
  }[kind];
  return (
    <span className="inline-flex h-[28px] items-center gap-[7px] rounded-[5px] border border-[#e6e8ef] bg-white px-[10px] text-[13px] font-semibold" style={{ color: config.color }}>
      <span className="grid size-[18px] place-items-center rounded-[4px] text-[14px]" style={{ background: config.bg }}>{config.icon}</span>
      {config.text}
    </span>
  );
}

function WorksWithLogoGroup() {
  return (
    <span className="relative inline-flex h-[32px] w-[240px] items-center rounded-[3px] border border-[#F0F0F0] bg-white">
      <span className="pointer-events-none absolute left-[80px] top-[8px] h-[16px] border-l border-[#F0F0F0]" />
      <span className="pointer-events-none absolute left-[160px] top-[8px] h-[16px] border-l border-[#F0F0F0]" />
      <span className="flex h-full w-[80px] items-center justify-center">
        <Image src="/assets/zapier.png" alt="Zapier" width={56} height={17} className="object-contain max-h-[17px]" />
      </span>
      <span className="flex h-full w-[80px] items-center justify-center">
        <Image src="/assets/n8n.png" alt="n8n" width={36} height={22} className="object-contain max-h-[22px]" />
      </span>
      <span className="flex h-full w-[80px] items-center justify-center">
        <Image src="/assets/webhooks.png" alt="Webhooks" width={66} height={14} className="object-contain max-h-[14px]" />
      </span>
    </span>
  );
}

const importMethods: { key: ImportMethod; title: string; desc: React.ReactNode; icon: React.ReactNode }[] = [
  { key: "linkedin", title: "LinkedIn Search", desc: <>(Basic, Sales Nav, Post,<br />Group or Event URL)</>, icon: <span className="grid size-[24px] place-items-center rounded-[3px] bg-[#0A66C2] text-[13px] font-bold text-white">in</span> },
  { key: "csv", title: "Upload CSV File", desc: <>Upload LinkedIn profiles<br />via CSV. <span className="text-[var(--color-primary)]">Download Sample</span></>, icon: <FileSpreadsheet size={22} /> },
  { key: "lookalike", title: "Lookalike Audience", desc: <>Use Lead Finder to find<br />audience.</>, icon: <UserRoundSearch size={22} /> },
  { key: "webhook", title: "Inbound Webhook", desc: <>Sync leads from zapier,<br />n8n make in real time</>, icon: <IntegrationLogo kind="webhooks" /> },
];

export function ImportCards({ selected, disabled = false, onSelect }: { selected?: ImportMethod; disabled?: boolean; onSelect?: (method: ImportMethod) => void }) {
  return (
    <div className="mt-[14px] grid grid-cols-4 gap-[14px] pr-[173px]">
      {importMethods.map((method) => {
        const active = method.key === selected;
        return (
          <button
            key={method.key}
            type="button"
            disabled={disabled && !active}
            onClick={() => onSelect?.(method.key)}
            className={cn(
              "relative h-[146px] rounded-[8px] border bg-[#fbfcff] px-[12px] py-[18px] text-left transition",
              active ? "border-[var(--color-primary)] shadow-[0_0_0_1px_rgba(55,98,238,0.08)]" : "border-[var(--color-border-light)]",
              disabled && !active && "opacity-60",
              onSelect && "cursor-pointer hover:border-[var(--color-primary)]",
            )}
          >
            {active ? <span className="absolute right-[12px] top-[11px] grid size-[18px] place-items-center rounded-[4px] bg-[var(--color-primary)] text-white shadow-[0_4px_8px_rgba(55,98,238,0.35)]"><Check size={13} strokeWidth={3} /></span> : null}
            <div className={cn("mb-[18px] text-[var(--color-primary)]", disabled && !active && "text-[#778195]")}>{method.icon}</div>
            <h3 className="m-0 text-[14px] font-[700] leading-[19px] text-[var(--color-text-secondary)]">{method.title}</h3>
            <p className="mt-[8px] text-[12px] leading-[18px] text-[var(--color-text-body)]">{method.desc}</p>
          </button>
        );
      })}
    </div>
  );
}

export function BottomActions({ previousHref, nextHref = "#", nextLabel = "Next", submit = false }: { previousHref?: string; nextHref?: string; nextLabel?: string; submit?: boolean }) {
  return (
    <div className={cn("mt-[46px] flex w-full items-center justify-end px-[25px] pb-[56px]", previousHref ? "gap-0" : "")}>
      {previousHref ? <Link href={previousHref} style={{ color: "#3666EE" }} className="inline-flex h-[37px] w-[134px] items-center justify-center gap-[10px] rounded-[5px] px-[23px] text-[14px] font-medium leading-[17px] tracking-[0.4px]"><PreviousIcon />Previous</Link> : null}
      <PrimaryLink href={nextHref}>{submit ? "Submit" : nextLabel}</PrimaryLink>
    </div>
  );
}

export function LinkedInUrlForm() {
  return (
    <div className="mt-[18px] rounded-[6px] border border-[var(--color-border-soft)] bg-white px-[25px] py-[32px]">
      <div className="mb-[14px] flex items-center justify-between">
        <div className="flex items-center gap-[14px] text-[var(--color-text-secondary)]">
          <span className="grid size-[24px] place-items-center rounded-[3px] bg-[#0A66C2] text-[14px] font-bold text-white">in</span>
          <span>Find your target audience with <span className="text-[var(--color-primary)] underline">LinkedIn Search</span> or <span className="text-[var(--color-primary)] underline">Sales Navigator</span> or <span className="text-[var(--color-primary)] underline">Post URL</span> or <span className="text-[var(--color-primary)] underline">Group URL</span></span>
        </div>
        <span className="text-[12px] text-[var(--color-primary)]">ⓘ Search Guide</span>
      </div>
      <div className="flex items-center gap-[12px]">
        <Input placeholder="https://www.linkedin.com/search/results/people/?keywords=" className="h-[38px] flex-1" />
        <PrimaryLink href="/upload-csv" className="w-[106px] px-0">Validate</PrimaryLink>
      </div>
      <div className="mt-[8px] flex items-center gap-[8px] text-[12px] text-[var(--color-text-muted)]"><span className="grid size-[8px] place-items-center rounded-full bg-[var(--color-primary-soft)]"><span className="size-[4px] rounded-full bg-[var(--color-primary)]" /></span>Paste the search URL directly from Linkedin</div>
    </div>
  );
}

export function UploadBox() {
  return (
    <div className="relative mt-[23px] flex h-[159px] flex-col items-center justify-center rounded-[4px] bg-[#F8FAFF] text-center">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100">
        <rect x="0.5" y="0.5" width="99" height="99" rx="1.4" fill="none" stroke="#3666EE" strokeWidth="1" strokeDasharray="8 8" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="mb-[12px] grid size-[29px] place-items-center rounded-[5.52381px] bg-[#EAEFFF] text-[var(--color-primary)]"><Upload size={19.33} strokeWidth={1.8} /></span>
      <p className="m-0 text-[14px] leading-[21px] text-[var(--color-primary)]">Drag a File or click a browse</p>
      <p className="m-0 text-[12px] leading-[18px] text-[var(--color-text-body)]">File with up to 100 rows works best</p>
    </div>
  );
}

export function MappingPanel() {
  const rows = ["Full name", "First name", "Last name", "Company Name", "Position", "Headline"];
  const counts = [35, 3, 12, 36, 25, 25];
  return (
    <div className="mt-[18px] rounded-[6px] border border-[var(--color-border-soft)] bg-white">
      <div className="relative px-[16px] py-[24px]">
        <Trash2 className="absolute right-[24px] top-[18px] text-[var(--color-danger)]" size={20} />
        <h2 className="m-0 text-[24px] font-[500] leading-[29px] text-[var(--color-text-secondary)]">Map Properties</h2>
        <p className="mt-[14px] flex items-center gap-[8px] text-[16px] text-[var(--color-text-secondary)]"><Check size={16} className="text-[var(--color-primary)]" /> Make sure file includes contact name and phone number</p>
      </div>
      <div className="border-t border-[var(--color-border-soft)] p-[12px]">
        <div className="grid grid-cols-[1fr_315px] gap-[24px]">
          <div className="rounded-[6px] border border-[var(--color-border-soft)]">
            <div className="grid grid-cols-2 border-b border-[var(--color-border-soft)] px-[18px] py-[16px] font-semibold text-[var(--color-text-title)]"><span>Contact Field</span><span>CSV Column</span></div>
            <div className="grid grid-cols-2 gap-x-[18px] gap-y-[13px] p-[12px]">
              {rows.map((row, index) => (
                <div key={row} className="contents">
                  <div className="flex h-[37px] items-center gap-[10px] rounded-[5px] border border-[var(--color-border-input)] px-[16px] text-[var(--color-text-body)]"><FileSpreadsheet size={18} className="text-[var(--color-success)]" />{row}</div>
                  <div className="flex h-[37px] items-center justify-between rounded-[5px] border border-[var(--color-border-input)] bg-[#f7f7f8] px-[16px] text-[var(--color-text-body)]"><span className="flex items-center gap-[10px]"><UserRound size={18} className="text-[#637083]" />{row}</span><span>({counts[index]})</span></div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[6px] border border-[var(--color-border-soft)]">
            <div className="flex h-[49px] items-center justify-between border-b border-[var(--color-border-soft)] px-[16px] font-semibold text-[var(--color-text-title)]"><span>Unmapped Works</span><span className="h-[18px] w-px bg-[var(--color-border-input)]" /></div>
            <div className="p-[16px]">
              <Input leftIcon={<Search size={14} />} placeholder="Search" className="h-[29px]" />
              {["Location (9)", "Industry (3)", "Notes (9)"].map((name) => (
                <div key={name} className="mt-[10px] flex h-[37px] items-center justify-between rounded-[5px] border border-[#c7d9ff] bg-[#f4f8ff] px-[13px] text-[var(--color-text-body)]"><span className="flex items-center gap-[10px]"><List size={18} className="text-[#637083]" />{name}</span><span>(3)</span></div>
              ))}
              <p className="mt-[12px] text-right text-[var(--color-primary)]">Clear All Matched</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Overlay({ children }: { children: React.ReactNode }) {
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.38)] backdrop-blur-[5px]">{children}</div>;
}

function WorkflowIllustration({ kind }: { kind: "advanced" | "standard" }) {
  return (
    <div className={cn("relative grid size-[84px] place-items-center rounded-[8px]", kind === "advanced" ? "bg-[#e7f6ff]" : "bg-[#f0faff]")}>
      <div className="absolute left-[15px] top-[18px] h-[6px] w-[62px] rounded-full bg-[#3ba6f6]" />
      <div className="h-[48px] w-[66px] rounded-[5px] border border-[#a9d9ff] bg-[#f7fbff] shadow-sm">
        <div className="mt-[12px] flex gap-[5px] px-[8px]">
          <span className="h-[11px] w-[22px] rounded-[2px] bg-[#7ec7ff]" />
          <span className="h-[11px] w-[22px] rounded-[2px] bg-[#bee5ff]" />
        </div>
        <div className="mt-[7px] space-y-[3px] px-[8px]">
          <span className="block h-[3px] w-[35px] rounded bg-[#68bbff]" />
          <span className="block h-[3px] w-[44px] rounded bg-[#b4dbf7]" />
          <span className="block h-[3px] w-[31px] rounded bg-[#b4dbf7]" />
        </div>
      </div>
      {kind === "advanced" ? <span className="absolute bottom-[17px] right-[14px] h-[32px] w-[26px] rounded-[3px] border border-[#7ec7ff] bg-[#d7f0ff]" /> : null}
    </div>
  );
}

export function WorkflowModeModal() {
  const [selected, setSelected] = useState<"advanced" | "standard" | null>(null);
  return (
    <DashboardShell parent="Campaign" title="Campaign">
      <ShellCard>
        <div className="flex items-center gap-[14px] p-[25px]"><Input value="All" readOnly className="w-[190px]" rightIcon={<ChevronDown size={18} />} /><Input placeholder="Search" className="w-[190px]" leftIcon={<Search size={18} />} /><Link href="/workflow" className="ml-auto inline-flex h-[38px] items-center justify-center rounded-[5px] bg-[image:var(--gradient-primary)] px-[23px] !text-white">New Campaign</Link></div>
      </ShellCard>
      <Overlay>
        <div className="w-[672px] max-w-[calc(100vw-32px)] overflow-hidden rounded-[6px] bg-white shadow-[var(--shadow-popover)]">
          <div className="flex min-h-[70px] items-start justify-between rounded-t-[5px] bg-[#F8F8F8] px-[20px] sm:px-[28px] py-[12px]">
            <div><h2 className="m-0 text-[18px] sm:text-[20px] font-medium leading-[24px] text-[var(--color-text-secondary)]">Select Workflow Mode</h2><p className="m-0 text-[12px] sm:text-[14px] text-[var(--color-text-body)]">Choose how you want your campaign to behave</p></div>
            <CloseButton href="/" />
          </div>
          <div className="space-y-[20px] px-[20px] sm:px-[49px] py-[28px]">
            <button type="button" onClick={() => setSelected("advanced")} className={cn("flex min-h-[136px] w-full flex-col sm:flex-row sm:items-center justify-between gap-[16px] rounded-[6px] border px-[14px] py-[16px] text-left transition", selected === "advanced" ? "border-[#bdd0ff] bg-[#f7f9ff]" : "border-[var(--color-border-soft)] bg-white")}>
              <div className="flex items-start gap-[13px]"><span className={cn("mt-[3px] grid size-[18px] place-items-center rounded-full border shrink-0", selected === "advanced" ? "border-[var(--color-primary)] bg-[var(--color-primary)]" : "border-[#d3d5de] bg-white")}><span className={cn("size-[6px] rounded-full", selected === "advanced" ? "bg-white" : "bg-transparent")} /></span><div><p className="m-0 text-[14px] font-bold text-[var(--color-text-secondary)]">Advanced Workflow <Badge tone="green" className="ml-[8px] h-[22px] rounded-full bg-[#ddf8e9] text-[#28c76f]">Recommended</Badge></p><p className="mt-[10px] text-[15px] text-[var(--color-text-body)]">Best for high-volume outreach</p><p className="mt-[10px] text-[13px] sm:text-[14px] text-[var(--color-text-body)]"><span className="text-[#b4b4b4]">●</span> Conditional logic &nbsp;&nbsp; <span className="text-[#b4b4b4]">●</span> Multiple paths &nbsp;&nbsp; <span className="text-[#b4b4b4]">●</span> More control</p></div></div>
              <Image src="/assets/advanced-workflow.png" alt="Advanced Workflow" width={84} height={84} className="object-contain size-[84px] shrink-0 self-center sm:self-auto" />
            </button>
            <button type="button" onClick={() => setSelected("standard")} className={cn("flex min-h-[136px] w-full flex-col sm:flex-row sm:items-center justify-between gap-[16px] rounded-[6px] border px-[14px] py-[16px] text-left transition", selected === "standard" ? "border-[#bdd0ff] bg-[#f7f9ff]" : "border-[var(--color-border-soft)] bg-white")}>
              <div className="flex items-start gap-[13px]"><span className={cn("mt-[3px] grid size-[18px] place-items-center rounded-full border shrink-0", selected === "standard" ? "border-[var(--color-primary)] bg-[var(--color-primary)]" : "border-[#d3d5de] bg-white")}><span className={cn("size-[6px] rounded-full", selected === "standard" ? "bg-white" : "bg-transparent")} /></span><div><p className="m-0 text-[14px] font-bold text-[var(--color-text-secondary)]">Standard Workflow</p><p className="mt-[10px] text-[15px] text-[var(--color-text-body)]">Best for beginners</p><p className="mt-[10px] text-[13px] sm:text-[14px] text-[var(--color-text-body)]"><span className="text-[#b4b4b4]">●</span> Linear steps &nbsp;&nbsp; <span className="text-[#b4b4b4]">●</span> No conditions &nbsp;&nbsp; <span className="text-[#b4b4b4]">●</span> Easy Setup</p></div></div>
              <Image src="/assets/standard-workflow.png" alt="Standard Workflow" width={84} height={84} className="object-contain size-[84px] shrink-0 self-center sm:self-auto" />
            </button>
            <div className="flex justify-end gap-[12px] border-t border-[var(--color-border-soft)] pt-[14px]"><SecondaryLink href="/" className="w-[83px] px-0">Close</SecondaryLink>{selected ? <PrimaryLink href="/campaign-type" className="w-[79px] px-0">Next</PrimaryLink> : <PrimaryButton disabled className="w-[79px] px-0">Next</PrimaryButton>}</div>
          </div>
        </div>
      </Overlay>
    </DashboardShell>
  );
}

export function LookalikesEmptyModal() { return <LookalikeModal mode="empty" />; }
export function LookalikesListModal() { return <LookalikeModal mode="list" />; }

function LookalikeModal({ mode }: { mode: "empty" | "list" }) {
  return (
    <WorkflowShell active="target">
      <WorkflowRail><SectionHeader title="Choose Import Method" complete /><div className="mt-[18px]"><ImportCards selected="lookalike" disabled /></div></WorkflowRail>
      <BottomActions nextHref="/sender-profiles" />
      <Overlay>
        <div className={cn("overflow-hidden rounded-[6px] bg-white shadow-[var(--shadow-popover)]", mode === "empty" ? "h-[545px] w-[688px]" : "h-[434px] w-[703px]")}>
          <div className="flex h-[89px] items-start justify-between rounded-t-[5px] bg-[#F8F8F8] px-[26px] py-[19px]"><div><h2 className="m-0 text-[24px] font-medium leading-[29px] text-[var(--color-text-secondary)]">Lookalikes</h2><p className="m-0 text-[14px] text-[#444050]">Select a lookalike list for this campaign</p></div><CloseButton href="/lookalike/selected" /></div>
          {mode === "empty" ? <div className="flex h-[456px] flex-col items-center justify-center text-center"><h3 className="m-0 text-[26px] font-bold text-[var(--color-text-secondary)]">You don’t have any leads</h3><p className="mt-[8px] text-[14px] text-[var(--color-text-body)]">Create a lead list to start running campaigns</p><PrimaryLink href="/lookalike" className="mt-[24px] w-[134px] px-0">Create a List</PrimaryLink></div> : <div className="px-[26px] py-[22px]">{["Founder", "Tech Profiles"].map((item, idx) => <div key={item} className="mb-[12px] flex h-[64px] items-center justify-between rounded-[5px] border border-[#bdd0ff] bg-[#f7f9ff] px-[24px]"><div className="flex items-center gap-[13px]"><List size={21} className="text-[#50647c]" /><span className="text-[18px] font-bold text-[var(--color-text-title)]">{item}</span><span className="text-[14px] text-[var(--color-text-body)]">(1000+ Users in the List)</span></div>{idx === 0 ? <CheckboxMark checked /> : null}</div>)}<div className="text-right text-[var(--color-primary)]">Add New</div><div className="mt-[65px] flex justify-end gap-[16px] border-t border-[var(--color-border-soft)] pt-[24px]"><SecondaryLink href="/lookalike/selected" className="w-[95px] px-0">Cancel</SecondaryLink><PrimaryLink href="/sender-profiles" className="w-[122px] px-0">Select List</PrimaryLink></div></div>}
        </div>
      </Overlay>
    </WorkflowShell>
  );
}

function HealthCircle({ value }: { value: number }) {
  return <div className="grid size-[42px] place-items-center rounded-full" style={{ background: `conic-gradient(#ff9f43 0 ${value}%, #ebe9f1 ${value}% 100%)` }}><span className="grid size-[30px] place-items-center rounded-full bg-white text-[13px] font-bold text-[var(--color-text-secondary)]">{value}</span></div>;
}

function ConnectedPill() { return <span className="inline-flex h-[22px] w-[86px] items-center justify-center rounded-[17px] bg-[#28C76F] px-[9px] text-center text-[12px] font-semibold leading-[18px] text-white">Connected</span>; }
function RunningPill() { return <span className="inline-flex h-[28px] items-center justify-center gap-[6px] rounded-[6px] bg-[#E8FAF0] px-[12px] text-[13px] font-bold text-[#28C76F]"><Zap size={14} className="fill-[#28C76F] stroke-[#28C76F]" />Running</span>; }
function ChannelBadge({ children }: { children: React.ReactNode }) { return <span className="inline-flex h-[23px] items-center justify-center gap-[10px] rounded-[4px] bg-[#EDF2FC] px-[8px] py-[4px] text-[12px] font-bold leading-[15px] text-[#5269AB]">{children}</span>; }

export function SenderProfilesScreen() {
  return (
    <WorkflowShell active="sender">
      <div className="px-[25px] pt-[22px]">
        <div className="inline-flex h-[40px] overflow-hidden rounded-[5px] border border-[var(--color-primary)] text-[var(--color-primary)]"><button className="w-[151px] bg-[var(--color-primary-soft)]">LinkedIn Profile</button><button className="w-[148px]">Email Accounts</button></div>
        <div className="mt-[24px] overflow-hidden rounded-[10px] border border-[var(--color-border-soft)] bg-white">
          <div className="flex h-[75px] items-center justify-between px-[29px]"><div><h2 className="m-0 flex items-center gap-[8px] text-[17px] font-bold text-[var(--color-text-secondary)]"><span className="grid size-[21px] place-items-center rounded-[3px] bg-[#0a66c2] text-[14px] font-bold text-white">in</span> LinkedIn Profile</h2><p className="m-0 text-[12px] text-[var(--color-text-body)]">Pick which LinkedIn profiles you want to use for this campaign.</p></div><PrimaryLink href="#" className="!h-[30px] !w-[113px] !gap-[8px] !bg-none !bg-[#3666EE] !px-0 !text-[11px] font-medium !leading-[13px] tracking-[0.366667px]"><Plus size={12.5} strokeWidth={2} /> Add Account</PrimaryLink></div>
          <div className="border-t border-[var(--color-border-soft)] p-[28px] pb-[25px]"><div className="flex items-center justify-between"><div className="flex items-center gap-[24px]"><span>Show</span><span className="text-[12px] text-[var(--color-text-muted)]">10</span><ChevronDown size={16} /></div><Input placeholder="Search" leftIcon={<Search size={14} />} className="h-[30px] w-[174px]" /></div></div>
          <div className="grid h-[39px] grid-cols-[42px_1.8fr_1fr_1.5fr_1.4fr_1fr] items-center bg-[var(--color-row-header)] px-[15px] text-[12px] font-bold tracking-[1.2px] text-[var(--color-text-secondary)]"><CheckboxMark /><span>NAME</span><span>HEALTH</span><span>DAILY LIMITS</span><span>ACCOUNT TYPE</span><span>STATUS</span></div>
          <div className="grid h-[64px] grid-cols-[42px_1.8fr_1fr_1.5fr_1.4fr_1fr] items-center px-[15px]"><CheckboxMark /><div className="flex items-center gap-[12px]"><Avatar size={32} /><div><p className="m-0 font-bold text-[var(--color-text-secondary)]">Edgar Jones</p><p className="m-0 text-[12px] text-[var(--color-text-body)]">1,250 connections</p></div></div><HealthCircle value={72} /><span className="inline-flex h-[28px] w-[135px] items-center rounded-[5px] border border-[#D0D0D0] bg-white px-[12px] text-[14px] font-medium leading-[24px] text-[#444050]">Invites: 40 / day</span><span className="flex items-center gap-[10px]"><span className="grid size-[22px] place-items-center rounded-[3px] bg-[#f2b91d] text-white font-bold">in</span>Premium</span><ConnectedPill /></div>
        </div>
      </div>
      <BottomActions previousHref="/lookalike/selected" nextHref="/settings" submit />
    </WorkflowShell>
  );
}

export function SettingsScreen() {
  return (
    <WorkflowShell active="settings">
      <div className="settings-screen px-[25px] pt-[21px]">
        <div className="border border-[var(--color-border-soft)] px-[24px] py-[28px]">
          <label className="mb-[10px] block font-semibold text-[var(--color-text-title)]">Campaign name</label><div className="flex h-[38px] items-center rounded-[5px] border border-[var(--color-primary)] px-[15px] text-[14px] font-medium leading-[24px] text-[#444050]">New Outreach Campaign</div>
          <div className="mt-[32px]"><h3 className="m-0 text-[16px] font-semibold text-[var(--color-text-title)]">Sending Window</h3><p className="m-0 text-[12px] text-[var(--color-text-body)]">Define when the campaign runs</p></div>
          <div className="mt-[14px] grid grid-cols-[1fr_0.92fr] gap-[20px]">
            <div className="rounded-[8px] border border-[var(--color-border-soft)] p-[22px]"><div className="flex h-[37px] items-center justify-between rounded-[5px] border border-[var(--color-border-input)] px-[17px] text-[14px] font-medium leading-[24px] text-[#444050]"><span>USA Outreach Time</span><ChevronDown size={18} className="text-[#6E6B7B]" /></div><div className="mt-[27px] flex gap-[7px]">{["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d, i) => <span key={d} className={cn("grid h-[34px] w-[54px] place-items-center rounded-[4px] border", i < 4 || i === 5 ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]" : "border-[var(--color-border-input)] text-[var(--color-text-muted)]")}>{d}</span>)}<span className="grid size-[34px] place-items-center rounded-[4px] border border-[var(--color-border-input)]"><Trash2 size={17} /></span></div><div className="mt-[25px] flex gap-[16px]"><div className="flex h-[38px] w-[240px] items-center gap-[9px] rounded-[5px] border border-[var(--color-border-input)] px-[12px] text-[14px] font-medium leading-[24px] text-[#444050]"><Calendar size={16} className="text-[var(--color-primary)]" />11:30 AM - 04:00 PM</div><div className="flex h-[38px] w-[220px] items-center rounded-[5px] border border-[var(--color-border-input)] px-[16px] text-[14px] font-medium leading-[24px] text-[#444050]">USA Timezone</div></div><div className="mt-[55px] flex items-center gap-[10px] text-[var(--color-primary)]"><Plus size={18} />Add New Window</div></div>
            <div className="rounded-[8px] border border-[var(--color-border-soft)]"><div className="flex h-[82px] items-center justify-between border-b border-[var(--color-border-soft)] px-[20px]"><div><h3 className="m-0 flex items-center gap-[11px] text-[16px] font-bold"><span className="grid size-[30px] place-items-center rounded-[4px] bg-[var(--color-primary)] text-white"><Wand2 size={18} /></span>AI Assist <span className="font-normal text-[var(--color-text-body)]">Optional</span></h3><p className="m-0 mt-[8px] text-[12px] text-[var(--color-text-body)]">Define when the campaign runs</p></div><PrimaryLink href="#" className="w-[104px] px-0">Train AI</PrimaryLink></div>{[["Auto message after reply detected", "AI auto-replies to leads who message you back"], ["Auto handle leads after", "AI takes over after two follow-ups."]].map((x, i) => <div key={i} className="flex h-[93px] items-center justify-between px-[20px]"><div><p className="m-0 flex items-center gap-[13px] text-[15px] font-semibold text-[var(--color-text-title)]"><span className="text-[var(--color-primary)]">{i === 0 ? <Send size={16} /> : <Rocket size={16} />}</span>{x[0]}{i === 1 ? <span className="grid h-[30px] w-[33px] place-items-center rounded-[4px] border border-[var(--color-border-input)] bg-white">2</span> : null}{i === 1 ? <span>Follow-ups</span> : null}</p><p className="ml-[29px] mt-[8px] text-[12px] text-[var(--color-text-body)]">{x[1]}</p></div><span className="h-[24px] w-[43px] rounded-full bg-[#c3c5c9] p-[4px]"><span className="block size-[16px] rounded-full bg-white" /></span></div>)}</div>
          </div>
        </div>
        <div className="mt-[46px] border border-[var(--color-border-soft)]"><div className="flex h-[52px] items-center gap-[11px] bg-[var(--color-primary-soft)] px-[20px]"><CheckboxMark checked /> <span>Select events to trigger zapier</span> <span className="text-[12px]">ⓘ</span></div><div className="grid h-[80px] grid-cols-5 items-center px-[20px]">{["Response received", "Invite sent", "Invitation accepted", "Invitation withdrawn", "Followup Sent"].map((e, i) => <div key={e} className="flex items-center gap-[12px]"><CheckboxMark checked={i === 0} /><span>{e}</span></div>)}</div><div className="flex h-[59px] items-center gap-[13px] border-t border-[var(--color-border-soft)] px-[18px]"><span className="text-[12px]">Works With</span><WorksWithLogoGroup /></div></div>
        <div className="mt-[18px] flex items-start justify-between">
          <p className="m-0 max-w-[430px] text-[12px] leading-[18px] text-[var(--color-text-body)]">If a lead answers your invite, message, or InMail, we<br />stop sending further steps automatically. <span className="text-[var(--color-primary)]">Learn more</span></p>
          <div className="flex items-center gap-0">
            <Link href="/sender-profiles" style={{ color: "#3666EE" }} className="inline-flex h-[37px] w-[134px] items-center justify-center gap-[10px] rounded-[5px] px-[23px] text-[14px] font-medium leading-[17px] tracking-[0.4px]"><PreviousIcon />Previous</Link>
            <PrimaryLink href="/stats-empty">Next</PrimaryLink>
          </div>
        </div>
      </div>
    </WorkflowShell>
  );
}

export function StatsEmptyScreen() {
  return (
    <WorkflowShell active="stats" cardClassName="!min-h-[calc(100vh-113px)]">
      <div className="flex min-h-[calc(100vh-250px)] flex-col items-center justify-center text-center">
        <Image src="/assets/no-stats.png" alt="No Stats" width={151} height={126} className="mb-[25px] h-[126px] w-[151px] object-contain" />
        <h2 className="m-0 text-[28px] font-bold text-[var(--color-text-secondary)]">No Stats Yet</h2><p className="mt-[10px] text-[15px] text-[var(--color-text-body)]">Once Campaign is launched, Statistics will be shown here.</p><PrimaryLink href="/stats" className="mt-[32px] h-[44px] w-[218px] gap-[11px]"><Rocket size={19} />Launch Campaign</PrimaryLink>
      </div>
    </WorkflowShell>
  );
}

export function CampaignTypeScreen() {
  const [selected, setSelected] = useState<ImportMethod | undefined>();
  return (
    <WorkflowShell active="target">
      <WorkflowRail>
        <SectionHeader title="Choose Import Method" />
        <ImportCards selected={selected} onSelect={setSelected} />
      </WorkflowRail>
      <div className="mt-[46px] flex w-full items-center justify-end px-[25px] pb-[56px]">{selected ? <PrimaryLink href="/campaign-type/selected">Next</PrimaryLink> : <PrimaryButton disabled>Next</PrimaryButton>}</div>
    </WorkflowShell>
  );
}

export function CampaignTypeSelectedScreen() {
  return (
    <WorkflowShell active="target">
      <WorkflowRail>
        <SectionHeader title="Choose Import Method" complete />
        <ImportCards selected="linkedin" disabled />
        <div className="mt-[31px]"><SectionHeader title="Paste LinkedIn Search URL" /></div>
        <LinkedInUrlForm />
      </WorkflowRail>
      <BottomActions nextHref="/upload-csv" />
    </WorkflowShell>
  );
}

export function UploadCsvScreen() {
  return (
    <WorkflowShell active="target">
      <WorkflowRail>
        <SectionHeader title="Choose Import Method" step="Step 1 of 2" />
        <ImportCards selected="csv" disabled />
        <div className="mt-[23px]"><SectionHeader title="Upload CSV File" step="Step 1 of 2" /></div>
        <UploadBox />
        <div className="mt-[10px] flex items-center gap-[3px] text-[12px] leading-[17px] text-[var(--color-text-body)]"><CloudDownload size={19.33} strokeWidth={1.5} className="text-[var(--color-primary)]" /> Download a sample file</div>
      </WorkflowRail>
      <BottomActions nextHref="/mapping" />
    </WorkflowShell>
  );
}

export function MappingScreen() {
  return (
    <WorkflowShell active="target">
      <WorkflowRail>
        <SectionHeader title="Upload CSV file Selected" step="Step 1 of 2" complete />
        <div className="mt-[20px]"><SectionHeader title="Upload CSV File" step="Step 1 of 2" complete /></div>
        <MappingPanel />
      </WorkflowRail>
      <BottomActions nextHref="/lookalike/selected" />
    </WorkflowShell>
  );
}

export function LookalikeSelectedScreen() {
  return (
    <WorkflowShell active="target">
      <WorkflowRail>
        <SectionHeader title="Choose Import Method" complete />
        <ImportCards selected="lookalike" disabled />
      </WorkflowRail>
      <BottomActions nextHref="/lookalike/search" />
    </WorkflowShell>
  );
}

function StatCard({ title, subtitle, children, className, action }: { title?: string; subtitle?: string; children: React.ReactNode; className?: string; action?: React.ReactNode }) {
  return (
    <div className={cn("rounded-[12px] border border-[#EBE9F1] bg-white shadow-[0_2px_4px_rgba(165,163,174,0.05)]", className)}>
      {title ? (
        <div className="flex items-start justify-between px-[24px] pt-[24px]">
          <div>
            <h3 className="m-0 text-[18px] font-semibold text-[#2F2B3D]">{title}</h3>
            {subtitle && <p className="m-0 mt-[4px] text-[13px] font-medium text-[#8E8B9B]">{subtitle}</p>}
          </div>
          {action}
        </div>
      ) : null}
      {children}
    </div>
  );
}

function FilterTabs() {
  return (
    <div className="inline-flex h-[30px] overflow-hidden rounded-[5px] border border-[#D8D6DE] text-[12px] font-semibold">
      <span className="flex w-[76px] items-center justify-center bg-[#F1F0F5] text-[#5E5873] border-r border-[#D8D6DE] cursor-pointer">
        LinkedIn
      </span>
      <span className="flex w-[53px] items-center justify-center bg-white text-[#B9B9C3] cursor-pointer">
        Email
      </span>
    </div>
  );
}

function InfoDot() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#BABFC7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block text-[#BABFC7]">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

function OverviewMetric({ label, value, percent, percentClass, barClass, barHeight, showInfo = false }: { label: string; value: string; percent?: string; percentClass?: string; barClass: string; barHeight: string; showInfo?: boolean }) {
  return (
    <div className="flex h-full flex-col border-r border-[#EBE9F1] last:border-r-0">
      <div className="mb-[12px] pl-[20px] pr-[16px]">
        <div className="flex items-center gap-[4px]">
          <span className="text-[14px] font-semibold text-[#5E5873]">{label}</span>
          {showInfo && <InfoDot />}
        </div>
        <div className="mt-[6px] flex items-center gap-[8px]">
          <span className="text-[24px] font-bold text-[#444050] leading-[30px]">{value}</span>
          {percent && (
            <span className={cn("rounded-[4px] px-[6px] py-[2px] text-[12px] font-bold", percentClass)}>
              {percent}
            </span>
          )}
        </div>
      </div>
      <div className="mt-auto pr-[16px]">
        <div className={cn("w-full rounded-tr-[8px]", barClass)} style={{ height: barHeight }} />
      </div>
    </div>
  );
}

function ReplyAnalysisRows() {
  return (
    <div className="border-t border-[#EBE9F1] px-[24px] pb-[24px] pt-[16px]">
      <div className="mb-[12px] flex justify-between text-[13px] font-semibold text-[#8E8B9B]">
        <span>Status</span>
        <span>Results</span>
      </div>
      <div className="space-y-[12px]">
        {[
          ["Positive", "12%", "bg-[#7367F0]"],
          ["Neutral", "14%", "bg-[#FF9F43]"],
          ["Negative", "8%", "bg-[#EA5455]"],
        ].map(([label, value, dot]) => (
          <div key={label} className="flex items-center justify-between text-[14px] font-semibold text-[#5E5873]">
            <span className="flex items-center gap-[10px]">
              <span className={cn("block size-[10px] rounded-full", dot)} />
              {label}
            </span>
            <span className="text-[#444050] font-bold">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ActivityItem({ time, title, subtitle, icon, color }: { time: string; title: string; subtitle: string; icon: React.ReactNode; color: string }) {
  return (
    <div className="relative flex gap-[12px]">
      <span className="absolute left-[15px] top-[16px] h-[calc(100%+18px)] w-[1px] bg-[#D8D6DE]" aria-hidden="true" />
      <span className={cn("relative z-[1] mt-[1px] grid size-[32px] shrink-0 place-items-center rounded-full text-white", color)}>{icon}</span>
      <div className="pt-[1px]">
        <p className="m-0 text-[12px] font-bold leading-[15px] text-[#5E5873]">{time}</p>
        <p className="m-0 mt-[6px] text-[14px] font-bold leading-[17px] text-[var(--color-text-title)]">{title}</p>
        <p className="m-0 mt-[2px] text-[14px] font-bold leading-[17px] text-[var(--color-text-title)]">{subtitle}</p>
      </div>
    </div>
  );
}

export function StatsScreen() {
  const perf = [
    ["Follow-up", "80%", "bg-[#3666ee]", "bg-[#eaf0ff]", "text-[#3666ee]"],
    ["InMail", "32%", "bg-[#28c76f]", "bg-[#e8faf0]", "text-[#28c76f]"],
    ["Email", "11%", "bg-[#ea5455]", "bg-[#ffebec]", "text-[#ea5455]"],
    ["Connection Message", "79%", "bg-[#3666ee]", "bg-[#eaf0ff]", "text-[#3666ee]"],
  ];
  const activity = [
    ["09:14 AM", "Campaign started", "by Aman S.", Rocket, "bg-[var(--color-primary)]"],
    ["10:30 AM", "Reply received", "from Suresh K.", Mail, "bg-[#7c59d1]"],
    ["10:35 AM", "Follow-up message sent", "by System", Send, "bg-[#ff705d]"],
    ["10:35 AM", "Connection accepted", "by Suresh K. (Prospect)", Send, "bg-[#ff705d]"],
    ["10:45 AM", "Campaign paused", "by Aman S.", Grip, "bg-[#ff9f43]"],
  ] as const;

  return (
    <DashboardShell parent="Campaign" title="Tech Founder">
      <ShellCard tall className="p-[25px]">
        <div className="w-full">
          <StepNav active="stats" />
          <div className="mt-[45px] flex gap-[14px]">
            <Input value="All" readOnly className="flex-1 max-w-[140px] sm:max-w-[190px]" rightIcon={<ChevronDown size={18} />} />
            <Input placeholder="Search" className="flex-1 max-w-[140px] sm:max-w-[190px]" leftIcon={<Search size={18} />} />
          </div>
          <div className="mt-[35px] grid grid-cols-1 lg:grid-cols-[1fr_255px] gap-[22px]">
            <div className="space-y-[20px]">
              <StatCard className="rounded-[12px] border-[#EBE9F1]">
                <div className="p-[24px]">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-[12px]">
                    <div>
                      <h3 className="m-0 flex items-center gap-[8px] text-[18px] font-semibold text-[#2F2B3D]">
                        <Megaphone size={20} className="text-[#3666EE]" />
                        Tech Founder
                      </h3>
                      <div className="ml-[28px] mt-[8px] flex gap-[7px]">
                        <ChannelBadge>LinkedIn</ChannelBadge>
                        <ChannelBadge>Email</ChannelBadge>
                      </div>
                    </div>
                    <div className="flex items-center gap-[14px] self-start sm:self-auto">
                      <RunningPill />
                      <Pause size={18} className="cursor-pointer text-[#5E5873] hover:text-[#2F2B3D]" />
                      <SquarePen size={18} className="cursor-pointer text-[#5E5873] hover:text-[#2F2B3D]" />
                    </div>
                  </div>
                  <div className="mt-[24px] rounded-[6px] bg-[#F8F7FA] p-[16px] sm:p-[20px]">
                    <div className="h-[8px] overflow-hidden rounded-full bg-white">
                      <div
                        className="h-full w-[37%] rounded-full bg-[repeating-linear-gradient(-45deg,#3666ee,#3666ee_8px,#6c8df9_8px,#6c8df9_16px)]"
                      />
                    </div>
                    <div className="mt-[16px] flex flex-col sm:flex-row sm:items-center justify-between gap-[12px] text-[13px] font-[600] text-[#5E5873]">
                      <div className="flex flex-wrap items-center gap-[8px] sm:gap-[12px]">
                        <span>Created: 8 Jan, 2026</span>
                        <span className="hidden sm:inline h-[14px] w-px bg-[#D8D6DE]" />
                        <span className="inline-flex items-center gap-[6px] rounded-[4px] bg-[#E8FAF0] px-[10px] py-[3px] text-[12px] font-bold text-[#28C76F]">
                          <Image src="/assets/synced-icon.png" alt="CRM Connected" width={20} height={20} className="object-contain" /> CRM Connected
                        </span>
                      </div>
                      <span>74 / 200 prospects processed</span>
                    </div>
                  </div>
                </div>
              </StatCard>

              <StatCard title="Campaign Overview" action={<FilterTabs />}>
                <div className="px-[24px] pb-[24px] pt-[24px] overflow-x-auto intricare-scrollbar">
                  <div className="grid h-[240px] grid-cols-5 border-b border-[#EBE9F1] pt-[10px] min-w-[650px] md:min-w-0">
                    <OverviewMetric label="New Leads" value="1,628" barClass="bg-[#7367f0]" barHeight="126px" />
                    <OverviewMetric label="Invites Sent" value="988" percent="61%" percentClass="bg-[#E8FAF0] text-[#28C76F]" barClass="bg-[#9fb9cf]" barHeight="92px" showInfo />
                    <OverviewMetric label="Invites Accepted" value="507" percent="49%" percentClass="bg-[#FFF5E6] text-[#FF9F43]" barClass="bg-[#d0eee8]" barHeight="68px" showInfo />
                    <OverviewMetric label="Messages Sent" value="460" percent="91%" percentClass="bg-[#E8FAF0] text-[#28C76F]" barClass="bg-[#e2f8cb]" barHeight="88px" />
                    <OverviewMetric label="Replies" value="202" percent="44%" percentClass="bg-[#FFF5E6] text-[#FF9F43]" barClass="bg-[#ddf4d8]" barHeight="54px" showInfo />
                  </div>
                </div>
              </StatCard>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_255px] gap-[16px]">
                <StatCard
                  title="Campaign Actions"
                  subtitle="Execution stats & engagement signals"
                  action={<FilterTabs />}
                >
                  <div className="px-[24px] pb-[28px] pt-[20px]">
                    <div className="grid grid-cols-2 gap-x-[48px] gap-y-[16px] text-[15px] font-semibold text-[#444050]">
                      {[
                        ["Remaining Leads:", "110"],
                        ["Profile Viewed:", "45"],
                        ["Follow-up message:", "10"],
                        ["Profile Followed:", "140"],
                        ["InMails Sent:", "20"],
                        ["Skills Endorsed:", "50"],
                        ["Emails:", "89"],
                        ["Comments Added:", "54"],
                      ].map(([a, b]) => (
                        <div key={a} className="flex justify-between">
                          <span className="text-[#5E5873]">{a}</span>
                          <span className="text-[#444050] font-bold">{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex h-[54px] items-center gap-[12px] bg-[#F0F4FF] px-[24px] text-[15px] font-bold text-[#444050] border-t border-[#EBE9F1]">
                    <span>Team:</span>
                    <div className="flex -space-x-[8px]">
                      <div className="relative rounded-full border-[2px] border-white overflow-hidden size-[32px]"><Avatar size={32} /></div>
                      <div className="relative rounded-full border-[2px] border-white overflow-hidden size-[32px]"><Avatar size={32} /></div>
                      <div className="relative rounded-full border-[2px] border-white overflow-hidden size-[32px]"><Avatar size={32} /></div>
                    </div>
                  </div>
                </StatCard>

                <StatCard
                  title="Reply Performance"
                  subtitle="Top reply channel"
                >
                  <div className="space-y-[18px] p-[24px] pt-[12px]">
                    {perf.map(([n, p, c, track, textColor]) => (
                      <div key={n} className="space-y-[8px]">
                        <div className="flex justify-between text-[14px] font-semibold text-[#5E5873]">
                          <span>{n}</span>
                          <span className={cn("font-bold", textColor)}>{p}</span>
                        </div>
                        <div className={cn("h-[8px] w-full rounded-full", track)}>
                          <div className={cn("h-full rounded-full", c)} style={{ width: p }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </StatCard>
              </div>
            </div>

            <div className="space-y-[14px]">
              <StatCard title="Reply Analysis">
                <div className="px-[14px] pt-[10px]">
                  <ReplyAnalysisMeter />
                </div>
                <ReplyAnalysisRows />
              </StatCard>

              <StatCard title="Recent Campaign Activity">
                <div className="p-[24px] pt-[12px]">
                  <div className="relative pl-[40px] space-y-[24px]">
                    <span className="absolute left-[15px] top-[16px] bottom-[36px] w-[1px] bg-[#D8D6DE]" aria-hidden="true" />

                    <div className="relative flex items-start">
                      <span className="absolute left-[-40px] top-[4px] grid size-[32px] place-items-center rounded-full bg-[#4B72F0] text-white">
                        <Rocket size={14} />
                      </span>
                      <div>
                        <p className="m-0 text-[12px] font-semibold leading-[15px] text-[#BABFC7]">09:14 AM</p>
                        <p className="m-0 mt-[4px] text-[14px] font-semibold text-[#444050] leading-[18px]">Campaign started</p>
                        <p className="m-0 mt-[2px] text-[13px] text-[#5E5873]">by <span className="underline cursor-pointer">Aman S.</span></p>
                      </div>
                    </div>

                    <div className="relative flex items-start">
                      <span className="absolute left-[-40px] top-[4px] grid size-[32px] place-items-center rounded-full bg-[#7367F0] text-white">
                        <MessageCircle size={14} className="fill-white" />
                      </span>
                      <div>
                        <p className="m-0 text-[12px] font-semibold leading-[15px] text-[#BABFC7]">10:30 AM</p>
                        <p className="m-0 mt-[4px] text-[14px] font-semibold text-[#444050] leading-[18px]">Reply received</p>
                        <p className="m-0 mt-[2px] text-[13px] text-[#5E5873]">from <span className="underline cursor-pointer font-bold">Suresh K.</span></p>
                      </div>
                    </div>

                    <div className="relative flex items-start">
                      <span className="absolute left-[-40px] top-[4px] grid size-[32px] place-items-center rounded-full bg-[#EA5455] text-white">
                        <CornerUpRight size={14} />
                      </span>
                      <div>
                        <p className="m-0 text-[12px] font-semibold leading-[15px] text-[#BABFC7]">10:35 AM</p>
                        <p className="m-0 mt-[4px] text-[14px] font-semibold text-[#444050] leading-[18px]">Follow-up message sent</p>
                        <p className="m-0 mt-[2px] text-[13px] text-[#5E5873]">by System</p>
                      </div>
                    </div>

                    <div className="relative flex items-start pl-[20px] mt-[-12px]">
                      <span
                        className="absolute left-[-25px] top-[-16px] w-[25px] h-[32px] border-l border-b border-[#D8D6DE] rounded-bl-[8px]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="m-0 text-[12px] font-semibold leading-[15px] text-[#BABFC7]">10:35 AM</p>
                        <p className="m-0 mt-[4px] text-[14px] font-semibold text-[#444050] leading-[18px]">Connection accepted</p>
                        <p className="m-0 mt-[2px] text-[13px] text-[#5E5873]">by <span className="underline cursor-pointer font-bold">Suresh K.</span> (Prospect)</p>
                      </div>
                    </div>

                    <div className="relative flex items-start">
                      <span className="absolute left-[-40px] top-[4px] grid size-[32px] place-items-center rounded-full bg-[#FF9F43] text-white">
                        <Pause size={14} className="fill-white" />
                      </span>
                      <div>
                        <p className="m-0 text-[12px] font-semibold leading-[15px] text-[#BABFC7]">10:45 AM</p>
                        <p className="m-0 mt-[4px] text-[14px] font-semibold text-[#444050] leading-[18px]">Campaign paused</p>
                        <p className="m-0 mt-[2px] text-[13px] text-[#5E5873]">by <span className="underline cursor-pointer">Aman S.</span></p>
                      </div>
                    </div>

                    <div className="relative flex items-start pl-[20px] mt-[-12px]">
                      <span
                        className="absolute left-[-25px] top-[-16px] w-[25px] h-[32px] border-l border-b border-[#D8D6DE] rounded-bl-[8px]"
                        aria-hidden="true"
                      />
                      <a
                        href="#"
                        className="inline-flex items-center gap-[6px] text-[14px] font-bold !text-[#3666EE] hover:underline"
                      >
                        <ExternalLink size={14} />
                        Open Activity Log
                      </a>
                    </div>
                  </div>
                </div>
              </StatCard>
            </div>
          </div>
        </div>
      </ShellCard>
    </DashboardShell>
  );
}

function ListingFilter({ label, width, chevron = true }: { label: string; width: string; chevron?: boolean }) {
  return (
    <button type="button" className="flex h-[38px] shrink-0 items-center justify-between rounded-[6px] border border-[#D8D6DE] bg-white px-[9px] text-[12px] font-normal leading-[24px] text-[#5E5873]" style={{ width }}>
      <span>{label}</span>
      {chevron ? <ChevronDown size={18} strokeWidth={2} /> : null}
    </button>
  );
}

function ListingChannelBadge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex h-[18px] items-center rounded-[4px] bg-[#EDF2FF] px-[5px] text-[12px] font-medium leading-[18px] text-[#5877C5]">{children}</span>;
}

function ListingRunningPill() {
  return (
    <span className="inline-flex h-[24px] w-[91px] items-center justify-center gap-[7px] rounded-[4px] bg-[#DFF7EC] px-[10px] text-[12px] font-semibold leading-[18px] text-[#28A86A]">
      <span className="flex h-[14px] w-[14px] items-center justify-center gap-[3px]" aria-hidden="true"><i className="h-[12px] w-[3px] rounded-full border border-current" /><i className="h-[12px] w-[3px] rounded-full border border-current" /></span>
      Running
    </span>
  );
}

function ListingDailyLimit() {
  return <span className="inline-flex h-[29px] w-[97px] items-center justify-center rounded-[5px] border border-[#D8D6DE] bg-white text-[12px] font-normal leading-[21px] text-[#6E6B7B]">40 invites/day</span>;
}

function ListingAvatarStack() {
  return (
    <div className="flex -space-x-[8px]">
      <Avatar size={32} />
      <Avatar size={32} />
    </div>
  );
}

function ListingMetric({ value, caption }: { value: string; caption: string }) {
  return (
    <div>
      <p className="m-0 text-[14px] font-bold leading-[21px] text-[#5E5873]">{value}</p>
      <p className="m-0 mt-[2px] text-[12px] font-normal leading-[18px] text-[#6E6B7B]">{caption}</p>
    </div>
  );
}

function ListingCrmCell({ index }: { index: number }) {
  if (index === 1 || index === 2) {
    return <button type="button" className="inline-flex h-[29px] w-[84px] items-center justify-center whitespace-nowrap rounded-[5px] border border-[#D8D6DE] bg-white !text-[12px] font-normal leading-[21px] text-[#6E6B7B]">Sync to CRM</button>;
  }

  return (
    <div>
      <p className="m-0 flex items-center gap-[6px] text-[14px] font-bold leading-[21px] text-[#5E5873]">
        <Image src="/assets/synced-icon.png" alt="Synced" width={20} height={20} className="object-contain" />
        Synced
      </p>
      <p className="m-0 mt-[2px] text-[12px] leading-[18px] text-[#6E6B7B]">{index + 1}h ago</p>
    </div>
  );
}

function ListingMenu({ open }: { open: boolean }) {
  if (!open) return null;
  return (
    <div className="absolute right-[18px] top-[31px] z-20 h-[117px] w-[202px] rounded-[8px_0px_8px_8px] border border-[#E8E8E8] bg-white shadow-[0px_7px_14.8px_rgba(0,0,0,0.23)]">
      <div className="flex h-full flex-col justify-center gap-[17px] px-[16px] text-[14px] font-medium leading-[21px] text-[#5E5873]">
        <p className="m-0 flex items-center gap-[12px]"><BarChart3 size={18} strokeWidth={1.8} />View Analytics</p>
        <p className="m-0 flex items-center gap-[12px]"><UserRoundSearch size={18} strokeWidth={1.8} />Edit Sequence</p>
        <p className="m-0 flex items-center gap-[12px]"><Plus size={18} strokeWidth={1.8} />Duplicate</p>
      </div>
    </div>
  );
}

export function CampaignListingScreen() {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const rows = ["Tech Founder", "Growth Ca...", "Campaign P...", "Lead Engine", "Campaign Hub", "Tech Founder", "Tech Founder", "Tech Founder"];
  const listingColumns = "42px 2.2fr 0.95fr 0.92fr 0.92fr 1.05fr 0.85fr 0.95fr 0.95fr 30px";

  return (
    <DashboardShell parent="Campaign" title="Campaign List">
      <ShellCard className="px-[25px] py-[25px] max-[900px]:overflow-x-auto">
        <div className="min-w-[1072px]">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="m-0 text-[18px] font-semibold leading-[22px] text-[#444050]">All Campaigns List</h1>
              <p className="mt-[6px] text-[12px] font-normal leading-[18px] text-[#6E6B7B]">A quick look at all of your outreach initiatives.</p>
            </div>
            <PrimaryLink href="/workflow" className="!h-[38px] !w-[161px] px-0">New Campaign</PrimaryLink>
          </div>

          <div className="mt-[24px] flex items-center justify-between">
            <div className="flex items-center gap-[12px]">
              <ListingFilter label="Channel" width="97px" />
              <ListingFilter label="Status" width="85px" />
              <ListingFilter label="Clear All" width="75px" chevron={false} />
            </div>
            <div className="mr-[20px] flex h-[38px] w-[153px] items-center justify-center gap-[10px] text-[14px] font-medium leading-[17px] tracking-[0.4px] text-[#64748B]"><CloudDownload size={17} strokeWidth={1.8} />Export List</div>
          </div>

          <div className="mt-[21px] overflow-visible rounded-[12px] border border-[#E0E0E0] bg-white">
            <div className="grid h-[40px] items-center rounded-t-[12px] bg-[#F3F2F7] px-[15px] text-[12px] font-semibold uppercase leading-[15px] tracking-[1px] text-[#5E5873]" style={{ gridTemplateColumns: listingColumns }}>
              <CheckboxMark /><span>ALL CAMPAIGNS</span><span>CRM</span><span>INVITES SENT</span><span>REPLY RATE</span><span>EMAIL SENT</span><span>SENDER</span><span>STATUS</span><span>DAILY LIMIT</span><span />
            </div>
            {rows.map((name, i) => (
              <div key={`${name}-${i}`} className="grid min-h-[90px] items-center border-t border-[#EEEEEE] bg-white px-[15px]" style={{ gridTemplateColumns: listingColumns }}>
                <CheckboxMark />
                <div>
                  <p className="m-0 flex items-center gap-[4px] text-[14px] font-bold leading-[21px] text-[#5E5873]"><span>{name}</span><ListingChannelBadge>LinkedIn</ListingChannelBadge><ListingChannelBadge>Email</ListingChannelBadge></p>
                  <p className="m-0 mt-[7px] text-[12px] font-normal leading-[18px] text-[#6E6B7B]">Created On: 21 Jan, 2026</p>
                </div>
                <ListingCrmCell index={i} />
                <ListingMetric value="265" caption="15% Accepted" />
                <ListingMetric value="125" caption="10% Received" />
                <ListingMetric value="400" caption="10% Mail Opened" />
                <ListingAvatarStack />
                <ListingRunningPill />
                <ListingDailyLimit />
                <div className="relative flex justify-end">
                  <button type="button" onClick={() => setOpenMenu(openMenu === i ? null : i)} aria-label="Row actions" className={cn("grid h-[30px] w-[20px] place-items-center rounded-[3px] text-[#111827]", openMenu === i && "bg-[#EFEAF8]")}>
                    <MoreVertical size={20} strokeWidth={3} />
                  </button>
                  <ListingMenu open={openMenu === i} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </ShellCard>
    </DashboardShell>
  );
}

export function ScreensIndex() {
  const links = [["/", "01 Default Layout"], ["/workflow", "02 Advanced Workflow"], ["/campaign-type", "03 Campaign Type"], ["/campaign-type/selected", "04 Selected Campaign Type"], ["/upload-csv", "05 Upload CSV"], ["/mapping", "06 Mapping Screen"], ["/lookalike/selected", "07 Selected Lookalikes Audience"], ["/lookalike/search", "08 Lookalike Empty"], ["/lookalike", "09 Lookalike List"], ["/sender-profiles", "10 Sender Profiles"], ["/settings", "11 Setting"], ["/stats-empty", "12 Stats Empty"], ["/stats", "13 Stats"], ["/campaigns", "14 Campaign Listing"]];
  return (
    <DashboardShell title="Prototype Screens">
      <ShellCard className="p-[25px]"><h1 className="m-0 text-[22px] font-bold text-[var(--color-text-title)]">Prototype Screens</h1><p className="mt-[6px] text-[13px] text-[var(--color-text-body)]">All implemented routes are visible here for review.</p><div className="mt-[24px] grid grid-cols-2 gap-[14px]">{links.map(([href, label]) => <Link key={href} href={href} className="flex h-[56px] items-center justify-between rounded-[6px] border border-[var(--color-border-soft)] px-[18px] font-semibold text-[var(--color-text-title)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"><span>{label}</span><ChevronRight size={18} /></Link>)}</div></ShellCard>
    </DashboardShell>
  );
}

