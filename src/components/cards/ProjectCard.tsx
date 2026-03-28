"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ExternalLink } from "lucide-react"

import { getProjectImagePath } from "@/content/assets"
import type { Project } from "@/content/projects"
import { IconGithub } from "@/components/icons/BrandIcons"
import { ImageWithFallback } from "@/components/shared/ImageWithFallback"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function ProjectCard({ project }: { project: Project }) {
  const reduce = useReducedMotion()
  const imageSrc = getProjectImagePath(project.slug)

  return (
    <div className="h-full">
      <Card
        className={cn(
          "group/card h-full gap-0 py-0 transition-[border-color,box-shadow] duration-300",
          "border-border/70 bg-card/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/[0.06]"
        )}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/50 bg-muted/15">
          <motion.div
            className="size-full"
            whileHover={
              reduce ? undefined : { scale: 1.04, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
            }
          >
            <ImageWithFallback
              src={imageSrc}
              alt={`Preview: ${project.title}`}
              fill
              rounded="none"
              className="absolute inset-0 min-h-[160px]"
              fallbackLabel={project.title}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </motion.div>
        </div>
        <CardHeader className="gap-3 px-5 pt-6">
          <CardTitle className="font-[family-name:var(--font-heading)] text-xl tracking-tight md:text-[1.35rem]">
            {project.title}
          </CardTitle>
          {project.context ? (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary/90">
              {project.context}
            </p>
          ) : null}
          <CardDescription className="text-[0.9375rem] leading-relaxed md:text-base">
            {project.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2 px-5 pb-1">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="secondary" className="font-normal">
              {tech}
            </Badge>
          ))}
        </CardContent>
        <CardFooter className="mt-auto flex flex-wrap gap-2 border-t-0 bg-transparent px-5 pb-5 pt-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "cursor-pointer gap-1.5"
              )}
            >
              <IconGithub className="size-3.5" />
              GitHub
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "cursor-pointer gap-1.5 shadow-sm shadow-primary/10"
              )}
            >
              <ExternalLink className="size-3.5" />
              Live
            </a>
          ) : null}
          {!project.githubUrl && !project.liveUrl ? (
            <span className="text-xs text-muted-foreground">
              Links available on request
            </span>
          ) : null}
        </CardFooter>
      </Card>
    </div>
  )
}
