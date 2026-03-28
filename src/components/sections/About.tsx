import { profile } from "@/content/profile"
import { SECTION_IDS } from "@/lib/constants"
import { SkillsBubbleChartClient } from "@/components/charts/SkillsBubbleChartClient"
import { FadeIn } from "@/components/shared/Motion"
import { Section } from "@/components/shared/Section"
import { Badge } from "@/components/ui/badge"

export function About() {
  return (
    <Section
      id={SECTION_IDS.about}
      index="01"
      eyebrow="About"
      title="Systems, streams, and scale"
      description="Backend engineering with strong data and distributed-systems fundamentals—from trading infrastructure to research compute."
    >
      <div className="grid gap-14 lg:grid-cols-[1fr_1.12fr] lg:gap-20">
        <FadeIn>
          <p className="text-base leading-[1.65] text-muted-foreground md:text-lg md:leading-relaxed">
            {profile.about}
          </p>
          <div className="mt-10 flex flex-wrap gap-2">
            <Badge variant="outline" className="font-normal">
              {profile.location}
            </Badge>
            <Badge variant="outline" className="font-normal">
              Backend · Event-driven systems
            </Badge>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="min-h-0">
          <div className="rounded-2xl border border-border/70 bg-card/50 p-1 shadow-sm ring-1 ring-foreground/[0.04] sm:p-1.5">
            <div className="rounded-[0.875rem] bg-background/40 px-4 py-4 sm:px-5 sm:py-5">
              <div className="mb-1 text-center">
                <p className="font-mono text-[0.7rem] font-medium tabular-nums tracking-[0.2em] text-primary">
                  01 — SKILLS
                </p>
                <p className="mt-2 font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  Capability map
                </p>
                <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-muted-foreground sm:text-[0.8125rem]">
                  Interactive packed bubble — hover for detail. Sizes are normalized today;
                  wire to years of experience when you want.
                </p>
              </div>
              <div className="mt-4 min-h-0">
                <SkillsBubbleChartClient />
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  )
}
