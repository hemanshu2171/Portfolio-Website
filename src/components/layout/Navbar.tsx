"use client"

import { useState } from "react"
import { MenuIcon } from "lucide-react"

import { profile } from "@/content/profile"
import { NAV_LINKS, SECTION_IDS } from "@/lib/constants"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

function NavLinks({
  className,
  onNavigate,
}: {
  className?: string
  onNavigate?: () => void
}) {
  return (
    <nav
      className={cn(
        "flex flex-col gap-0.5 md:flex-row md:items-center md:gap-1",
        className
      )}
    >
      {NAV_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className="group flex cursor-pointer items-baseline gap-2 rounded-lg px-2 py-2.5 text-sm text-muted-foreground transition-colors duration-200 hover:bg-muted/50 hover:text-foreground md:py-1.5"
        >
          <span className="font-mono text-[0.65rem] tabular-nums text-primary/75 opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:opacity-100">
            {link.index}
          </span>
          <span className="font-medium tracking-tight">{link.label}</span>
        </a>
      ))}
    </nav>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 pt-3 pb-2">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex h-12 items-center justify-between gap-4 rounded-2xl border border-border/70 bg-background/80 px-3 shadow-sm backdrop-blur-xl",
            "supports-backdrop-filter:bg-background/65"
          )}
        >
          <a
            href={`#${SECTION_IDS.hero}`}
            className="cursor-pointer font-[family-name:var(--font-heading)] text-sm font-semibold tracking-tight text-foreground transition-opacity duration-200 hover:opacity-85"
          >
            {profile.name.split(" ")[0]}
            <span className="text-primary">.</span>
          </a>

          <NavLinks className="hidden md:flex" />

          <div className="flex items-center gap-2">
            <a
              href={`#${SECTION_IDS.contact}`}
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "hidden shadow-md shadow-primary/15 transition-shadow duration-200 hover:shadow-lg hover:shadow-primary/20 md:inline-flex"
              )}
            >
              Let&apos;s talk
            </a>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    aria-label="Open menu"
                  />
                }
              >
                <MenuIcon className="size-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[min(100%,20rem)]">
                <SheetHeader>
                  <SheetTitle className="text-left font-[family-name:var(--font-heading)] text-lg">
                    Menu
                  </SheetTitle>
                </SheetHeader>
                <NavLinks
                  className="mt-6 px-1"
                  onNavigate={() => setOpen(false)}
                />
                <div className="mt-8 px-1">
                  <a
                    href={`#${SECTION_IDS.contact}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      buttonVariants(),
                      "inline-flex w-full cursor-pointer justify-center shadow-md shadow-primary/15"
                    )}
                  >
                    Let&apos;s talk
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
