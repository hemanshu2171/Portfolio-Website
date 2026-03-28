"use client"

import Image from "next/image"
import { ImageIcon } from "lucide-react"
import { useState } from "react"

import { cn } from "@/lib/utils"

export type ImageWithFallbackProps = {
  src?: string | null
  alt: string
  width?: number
  height?: number
  fill?: boolean
  sizes?: string
  className?: string
  imgClassName?: string
  priority?: boolean
  fallbackLabel?: string
  compact?: boolean
  rounded?: "none" | "lg" | "xl" | "full"
}

const roundedClass = {
  none: "",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
} as const

function Placeholder({
  label,
  rounded,
  compact,
}: {
  label?: string
  rounded: keyof typeof roundedClass
  compact?: boolean
}) {
  return (
    <div
      className={cn(
        "flex size-full flex-col items-center justify-center bg-linear-to-br from-primary/20 via-muted/40 to-background p-2 text-center",
        roundedClass[rounded]
      )}
    >
      {label ? (
        <span
          className={cn(
            "font-[family-name:var(--font-heading)] font-semibold tracking-tight text-foreground/90",
            compact ? "text-xs" : "text-base sm:text-lg"
          )}
        >
          {label}
        </span>
      ) : (
        <ImageIcon
          className={cn("text-muted-foreground/45", compact ? "size-5" : "size-8")}
          aria-hidden
        />
      )}
    </div>
  )
}

function ImageWithFallbackInner({
  src,
  alt,
  width,
  height,
  fill,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className,
  imgClassName,
  priority,
  fallbackLabel,
  compact,
  rounded = "lg",
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const trimmed = src?.trim() ?? ""
  const hasSrc = trimmed.length > 0
  const showPlaceholder = !hasSrc || failed

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-muted/25",
        roundedClass[rounded],
        fill && "size-full min-h-0",
        className
      )}
      style={
        !fill && width != null && height != null
          ? { width, height }
          : undefined
      }
    >
      {hasSrc && !failed ? (
        <>
          {!loaded ? (
            <div
              className={cn(
                "absolute inset-0 z-10 animate-pulse bg-muted/55",
                roundedClass[rounded]
              )}
              aria-hidden
            />
          ) : null}
          <Image
            src={trimmed}
            alt={alt}
            width={fill ? undefined : width}
            height={fill ? undefined : height}
            fill={fill}
            sizes={sizes}
            priority={priority}
            className={cn(
              "object-cover transition-transform duration-500 ease-out will-change-transform",
              roundedClass[rounded],
              imgClassName
            )}
            onLoadingComplete={() => setLoaded(true)}
            onError={() => setFailed(true)}
          />
        </>
      ) : null}
      {showPlaceholder ? (
        <div
          className={cn(
            "flex size-full items-stretch",
            hasSrc && failed ? "absolute inset-0" : "min-h-0",
            roundedClass[rounded]
          )}
        >
          <Placeholder label={fallbackLabel} rounded={rounded} compact={compact} />
        </div>
      ) : null}
    </div>
  )
}

export function ImageWithFallback(props: ImageWithFallbackProps) {
  const remountKey = props.src?.trim() || props.alt
  return <ImageWithFallbackInner key={remountKey} {...props} />
}
