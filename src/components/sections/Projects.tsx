import { projects } from "@/content/projects"
import { SECTION_IDS } from "@/lib/constants"
import { ProjectCard } from "@/components/cards/ProjectCard"
import { FadeIn, SectionReveal } from "@/components/shared/Motion"
import { Section } from "@/components/shared/Section"

export function Projects() {
  return (
    <Section
      id={SECTION_IDS.projects}
      index="03"
      eyebrow="Projects"
      title="Selected impact"
      description="Highlights from production systems—trading infrastructure, research compute, and full stack delivery. No public repo links where work is proprietary."
    >
      <SectionReveal>
        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          {projects.map((project, i) => (
            <FadeIn key={project.slug} delay={0.06 * i}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </SectionReveal>
    </Section>
  )
}
