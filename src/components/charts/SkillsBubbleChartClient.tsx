"use client"

import dynamic from "next/dynamic"

import type { SkillBubbleGroup } from "@/content/skillsChartData"

const SkillsBubbleChart = dynamic(
  () =>
    import("@/components/charts/SkillsBubbleChart").then((m) => ({
      default: m.SkillsBubbleChart,
    })),
  {
    ssr: false,
    loading: () => (
      <div
        className="min-h-[500px] w-full animate-pulse rounded-xl border border-border/60 bg-muted/20"
        aria-hidden
      />
    ),
  }
)

export type SkillsBubbleChartClientProps = {
  data?: SkillBubbleGroup[]
  className?: string
}

export function SkillsBubbleChartClient({
  data,
  className,
}: SkillsBubbleChartClientProps) {
  return <SkillsBubbleChart data={data} className={className} />
}
