import type { Experience } from "@/content/experience"
import { getCompanyLogoPath } from "@/content/assets"
import { ImageWithFallback } from "@/components/shared/ImageWithFallback"
import { toInitials } from "@/lib/initials"
import { cn } from "@/lib/utils"

export function ExperienceCard({
  item,
  isLast,
}: {
  item: Experience
  isLast: boolean
}) {
  const logoSrc = getCompanyLogoPath(item.company)
  const initials = toInitials(item.company)

  return (
    <div className="relative flex gap-6 md:gap-10">
      <div className="relative flex flex-col items-center" aria-hidden>
        <span className="z-10 mt-1.5 size-3 shrink-0 rounded-full border-2 border-primary bg-background shadow-[0_0_14px_oklch(0.7_0.18_292/0.4)]" />
        {!isLast ? (
          <span className="absolute top-5 bottom-0 w-px bg-linear-to-b from-primary/45 to-transparent" />
        ) : null}
      </div>

      <article
        className={cn(
          "min-w-0 flex-1 rounded-2xl pb-14 transition-colors duration-200 md:-ml-1 md:pl-5",
          "hover:bg-muted/15",
          isLast && "pb-0"
        )}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="shrink-0">
              <ImageWithFallback
                src={logoSrc}
                alt={`${item.company} logo`}
                width={48}
                height={48}
                rounded="full"
                compact
                fallbackLabel={initials}
                className="size-12 border border-border/60 bg-card/60 shadow-sm"
                sizes="48px"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight md:text-xl">
                {item.role}
              </h3>
              <p className="text-sm font-medium text-primary">{item.company}</p>
            </div>
          </div>
          <p className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground sm:pt-1 sm:text-right">
            {item.start} — {item.end}
          </p>
        </div>
        <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground md:text-base md:leading-relaxed">
          {item.highlights.map((point) => (
            <li
              key={point}
              className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:size-1 before:rounded-full before:bg-primary/75"
            >
              {point}
            </li>
          ))}
        </ul>
      </article>
    </div>
  )
}
