"use client"

import Highcharts from "highcharts"
import "highcharts/highcharts-more"
import HighchartsReact from "highcharts-react-official"
import { memo, useMemo } from "react"

import {
  type SkillBubbleGroup,
  skillsChartData,
} from "@/content/skillsChartData"

const CATEGORY_COLORS = [
  "rgba(139, 92, 246, 0.82)",
  "rgba(99, 102, 241, 0.82)",
  "rgba(192, 132, 252, 0.8)",
  "rgba(56, 189, 248, 0.78)",
] as const

function buildOptions(data: SkillBubbleGroup[]): Highcharts.Options {
  const series: Highcharts.SeriesOptionsType[] = data.map((group, index) => ({
    type: "packedbubble",
    name: group.name,
    color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
    data: group.data.map((d) => ({
      name: d.name,
      value: d.value,
      experienceYears: d.experienceYears,
    })),
  }))

  return {
    chart: {
      type: "packedbubble",
      backgroundColor: "transparent",
      height: 500,
      style: {
        fontFamily:
          "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      },
      animation: {
        duration: 800,
      },
      spacing: [12, 12, 8, 12],
    },
    title: { text: undefined },
    credits: { enabled: false },
    legend: {
      align: "center",
      verticalAlign: "bottom",
      itemStyle: {
        color: "oklch(0.74 0.02 280)",
        fontWeight: "500",
        fontSize: "11px",
      },
      itemHoverStyle: {
        color: "oklch(0.96 0.01 280)",
      },
      itemMarginTop: 6,
      symbolHeight: 10,
      symbolWidth: 10,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "oklch(0.14 0.016 280 / 96%)",
      borderColor: "oklch(1 0 0 / 12%)",
      borderRadius: 10,
      padding: 12,
      style: {
        color: "oklch(0.96 0.01 280)",
      },
      formatter: function (this: Highcharts.Point) {
        const pt = this as Highcharts.Point & { experienceYears?: number }
        const years =
          typeof pt.experienceYears === "number"
            ? `${pt.experienceYears} years`
            : "— years (placeholder)"
        return `<b>${String(pt.name)}</b><br/><span style="opacity:0.88">Experience: ${years}</span>`
      },
    },
    plotOptions: {
      packedbubble: {
        minSize: "18%",
        maxSize: "92%",
        layoutAlgorithm: {
          bubblePadding: 12,
          gravitationalConstant: 0.0095,
          splitSeries: true,
          seriesInteraction: false,
          dragBetweenSeries: false,
          parentNodeLimit: true,
          maxIterations: 1200,
          maxSpeed: 4,
          parentNodeOptions: {
            maxIterations: 500,
            marker: {
              fillOpacity: 0.11,
              lineWidth: 1,
              lineColor: "rgba(255,255,255,0.1)",
            },
          },
        },
        dataLabels: {
          enabled: true,
          allowOverlap: false,
          format: "{point.name}",
          style: {
            color: "oklch(0.98 0.01 280)",
            textOutline: "none",
            fontWeight: "500",
            fontSize: "9px",
          },
        },
        states: {
          hover: {
            halo: {
              size: 12,
              opacity: 0.18,
            },
            brightness: 0.1,
          },
        },
        marker: {
          fillOpacity: 0.92,
          lineWidth: 1,
          lineColor: "oklch(1 0 0 / 14%)",
          states: {
            hover: {
              radiusPlus: 4,
            },
          },
        },
      },
    },
    series,
  }
}

export type SkillsBubbleChartProps = {
  data?: SkillBubbleGroup[]
  className?: string
}

function SkillsBubbleChartInner({ data, className }: SkillsBubbleChartProps) {
  const resolved = data ?? skillsChartData
  const options = useMemo(() => buildOptions(resolved), [resolved])

  return (
    <HighchartsReact
      highcharts={Highcharts}
      options={options}
      immutable={true}
      containerProps={{
        className: className ?? "w-full",
      }}
    />
  )
}

export const SkillsBubbleChart = memo(SkillsBubbleChartInner)
