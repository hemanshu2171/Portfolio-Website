import { experiences } from "@/content/experience"
import { SECTION_IDS } from "@/lib/constants"
import { ExperienceCard } from "@/components/cards/ExperienceCard"
import { FadeIn, SectionReveal } from "@/components/shared/Motion"
import { Section } from "@/components/shared/Section"

export function Experience() {
  const sorted = [...experiences]

  return (
    <Section
      id={SECTION_IDS.experience}
      index="02"
      eyebrow="Experience"
      title="Where I have shipped impact"
      description="A snapshot of roles focused on product delivery, platform health, and team growth."
    >
      <SectionReveal>
        <div className="max-w-3xl space-y-2">
          {sorted.map((item, index) => (
            <FadeIn key={`${item.company}-${item.start}`} delay={0.08 * index}>
              <ExperienceCard
                item={item}
                isLast={index === sorted.length - 1}
              />
            </FadeIn>
          ))}
        </div>
      </SectionReveal>
    </Section>
  )
}
