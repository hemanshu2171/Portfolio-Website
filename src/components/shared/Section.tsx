import { cn } from "@/lib/utils"

interface SectionProps {
  id: string
  index?: string
  eyebrow?: string
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-28 border-b border-border/50 py-20 md:py-28 lg:py-36",
        className
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-14 max-w-3xl md:mb-20">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
            {index ? (
              <span
                className="font-mono text-[0.7rem] font-medium tabular-nums tracking-[0.22em] text-primary"
                aria-hidden
              >
                {index}
              </span>
            ) : null}
            {eyebrow ? (
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
          </div>
          <h2 className="mt-4 font-[family-name:var(--font-heading)] text-[1.75rem] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground sm:text-4xl md:text-[2.75rem] md:leading-[1.08]">
            {title}
          </h2>
          {description ? (
            <p className="mt-5 max-w-2xl text-base leading-[1.65] text-muted-foreground md:text-lg md:leading-relaxed">
              {description}
            </p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  )
}
