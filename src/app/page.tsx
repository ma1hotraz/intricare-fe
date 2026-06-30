import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Search } from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

export default function Home() {
  return (
    <DashboardShell title="Campaign">
      <Card className="relative min-h-[957px]" padded={false}>
        <div className="flex gap-[var(--space-6)] px-[20px] pt-[27px]">
          <Input readOnly value="All" aria-label="Campaign status" className="w-[190px]" rightIcon={<ChevronDown size={18} strokeWidth={1.8} />} />
          <Input placeholder="Search" aria-label="Search campaigns" className="w-[190px]" leftIcon={<Search size={18} strokeWidth={1.8} />} />
        </div>
        <div className="absolute left-1/2 top-[154px] flex -translate-x-1/2 flex-col items-center">
          <Image src="/assets/OBJECT.png" alt="No campaigns" width={354} height={296} className="h-[296px] w-[354px] object-contain" />
          <div className="mt-[24px] flex items-center gap-[12px]">
            <Link href="/workflow" className="inline-flex h-[38px] w-[161px] items-center justify-center rounded-[var(--radius-sm)] bg-[image:var(--gradient-primary)] text-[14px] font-[500] tracking-[0.4px] !text-white">
              New Campaign
            </Link>
            <Link href="/campaigns" className="inline-flex h-[38px] w-[161px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-primary)] bg-white text-[14px] font-[500] tracking-[0.4px] text-[var(--color-primary)]">
              View Campaigns
            </Link>
          </div>
        </div>
      </Card>
    </DashboardShell>
  );
}
