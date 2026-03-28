import { Code2, Mail } from "lucide-react"

import { IconGithub, IconLinkedin } from "@/components/icons/BrandIcons"

import { profile } from "@/content/profile"
import { NAV_LINKS, SECTION_IDS } from "@/lib/constants"
import { Separator } from "@/components/ui/separator"

const linkClass =
  "inline-flex cursor-pointer items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/50 bg-card/25">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between md:gap-16">
          <div className="max-w-sm">
            <p className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight">
              {profile.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {profile.title}
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <a href={`mailto:${profile.email}`} className={linkClass}>
                <Mail className="size-4 shrink-0 text-primary/80" />
                Email
              </a>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noreferrer noopener"
                className={linkClass}
              >
                <IconGithub className="size-4 shrink-0 text-primary/80" />
                GitHub
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className={linkClass}
              >
                <IconLinkedin className="size-4 shrink-0 text-primary/80" />
                LinkedIn
              </a>
              <a
                href={profile.social.leetcode}
                target="_blank"
                rel="noreferrer noopener"
                className={linkClass}
              >
                <Code2 className="size-4 shrink-0 text-primary/80" />
                LeetCode
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="md:pt-0.5">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Navigate
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              <li>
                <a
                  href={`#${SECTION_IDS.hero}`}
                  className="cursor-pointer text-sm text-foreground/85 transition-colors duration-200 hover:text-primary"
                >
                  Home
                </a>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="cursor-pointer text-sm text-foreground/85 transition-colors duration-200 hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Separator className="my-12 bg-border/50" />

        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          © {year} {profile.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}
