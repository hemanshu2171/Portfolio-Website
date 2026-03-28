import { Code2, Mail } from "lucide-react"

import { profile } from "@/content/profile"
import { SECTION_IDS } from "@/lib/constants"
import { IconGithub, IconLinkedin } from "@/components/icons/BrandIcons"
import { FadeIn } from "@/components/shared/Motion"
import { Section } from "@/components/shared/Section"
import { ContactForm } from "./ContactForm"

const rowClass =
  "group flex cursor-pointer items-center gap-4 rounded-xl p-1 -m-1 transition-colors duration-200 hover:bg-muted/25"

export function Contact() {
  return (
    <Section
      id={SECTION_IDS.contact}
      index="04"
      eyebrow="Contact"
      title="Let's connect"
      description="Open to backend, distributed systems, and fintech-adjacent roles—reach out by email or the links below."
      className="border-b-0"
    >
      <div className="grid gap-14 lg:grid-cols-[1fr_1.08fr] lg:gap-20">
        <FadeIn>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Prefer email or socials? I typically reply within a few business days.
          </p>
          <ul className="mt-10 space-y-2">
            <li>
              <a href={`mailto:${profile.email}`} className={rowClass}>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-card/50 transition-[border-color,background-color] duration-200 group-hover:border-primary/35 group-hover:bg-card">
                  <Mail className="size-4 text-primary" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Email
                  </span>
                  <span className="mt-0.5 block font-medium text-foreground">
                    {profile.email}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noreferrer noopener"
                className={rowClass}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-card/50 transition-[border-color,background-color] duration-200 group-hover:border-primary/35 group-hover:bg-card">
                  <IconGithub className="size-4 text-primary" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    GitHub
                  </span>
                  <span className="mt-0.5 block font-medium text-foreground">
                    Open source &amp; code
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className={rowClass}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-card/50 transition-[border-color,background-color] duration-200 group-hover:border-primary/35 group-hover:bg-card">
                  <IconLinkedin className="size-4 text-primary" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    LinkedIn
                  </span>
                  <span className="mt-0.5 block font-medium text-foreground">
                    Professional profile
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={profile.social.leetcode}
                target="_blank"
                rel="noreferrer noopener"
                className={rowClass}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-card/50 transition-[border-color,background-color] duration-200 group-hover:border-primary/35 group-hover:bg-card">
                  <Code2 className="size-4 text-primary" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    LeetCode
                  </span>
                  <span className="mt-0.5 block font-medium text-foreground">
                    Problem solving &amp; practice
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </FadeIn>

        <FadeIn delay={0.08}>
          <ContactForm />
        </FadeIn>
      </div>
    </Section>
  )
}
