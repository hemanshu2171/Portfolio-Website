"use client"

import { motion, useReducedMotion } from "framer-motion"

import { assets } from "@/content/assets"
import { profile } from "@/content/profile"
import { SECTION_IDS } from "@/lib/constants"
import { ImageWithFallback } from "@/components/shared/ImageWithFallback"
import { StaggerChildren, StaggerItem } from "@/components/shared/Motion"
import { buttonVariants } from "@/components/ui/button"
import { toInitials } from "@/lib/initials"
import { cn } from "@/lib/utils"

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section
      id={SECTION_IDS.hero}
      className="relative flex min-h-[min(100dvh,52rem)] flex-col justify-center overflow-hidden scroll-mt-28 border-b border-border/50"
    >
      <div
        className="hero-glow pointer-events-none absolute inset-0"
        aria-hidden
      />
      <div
        className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.35]"
        aria-hidden
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)] lg:gap-16 xl:gap-20">
          <StaggerChildren className="max-w-3xl">
            <StaggerItem>
              <p className="font-mono text-xs font-medium tracking-[0.22em] text-primary">
                Portfolio · {profile.location}
              </p>
            </StaggerItem>
            <StaggerItem>
              <h1 className="mt-6 font-[family-name:var(--font-heading)] text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.02]">
                {profile.name}
                <span className="mt-1 block text-gradient">{profile.title}</span>
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-8 max-w-xl text-base leading-[1.65] text-muted-foreground md:text-lg md:leading-relaxed">
                {profile.tagline}
              </p>
            </StaggerItem>
            <StaggerItem>
              <div className="mt-11 flex flex-wrap gap-3">
                <a
                  href={`#${SECTION_IDS.projects}`}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "min-h-11 cursor-pointer px-7 shadow-lg shadow-primary/20 transition-shadow duration-200 hover:shadow-xl hover:shadow-primary/25"
                  )}
                >
                  View projects
                </a>
                <a
                  href={`#${SECTION_IDS.contact}`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "min-h-11 cursor-pointer border-border/80 px-7 transition-colors duration-200 hover:border-primary/35 hover:bg-muted/40"
                  )}
                >
                  Contact
                </a>
              </div>
            </StaggerItem>
          </StaggerChildren>

          <motion.div
            className="mx-auto flex w-full max-w-[300px] justify-center lg:mx-0 lg:justify-end"
            initial={
              reduce ? undefined : { opacity: 0, scale: 0.96, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div
              className={cn(
                "w-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-border/60 transition-[box-shadow,ring-color] duration-300",
                "hover:shadow-xl hover:shadow-primary/10 hover:ring-primary/25"
              )}
            >
              <ImageWithFallback
                src={assets.profile}
                alt={profile.name}
                width={300}
                height={300}
                priority
                rounded="xl"
                className="w-full max-w-[300px]"
                fallbackLabel={toInitials(profile.name)}
                sizes="(max-width: 1024px) 260px, 300px"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
