export type SkillCategory = "frontend" | "backend" | "languages" | "platform"

export interface Skill {
  name: string
  category: SkillCategory
}

export const skills: Skill[] = [
  { name: "React", category: "frontend" },
  { name: "Angular", category: "frontend" },
  { name: "HTML & CSS", category: "frontend" },
  { name: "UI/UX · ui-ux-pro-max", category: "frontend" },
  { name: "Node.js & Express", category: "backend" },
  { name: "REST & microservices", category: "backend" },
  { name: "WebSockets", category: "backend" },
  { name: "Kafka & event streams", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "MySQL", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "TimescaleDB", category: "backend" },
  { name: "Go (Golang)", category: "languages" },
  { name: "Python", category: "languages" },
  { name: "JavaScript", category: "languages" },
  { name: "C++", category: "languages" },
  { name: "Docker", category: "platform" },
  { name: "Kong API Gateway", category: "platform" },
  { name: "Redis", category: "platform" },
  { name: "Ray & Slurm", category: "platform" },
  { name: "Celery", category: "platform" },
  { name: "Apache", category: "platform" },
]

export const skillCategoryLabels: Record<SkillCategory, string> = {
  frontend: "Frontend",
  backend: "Backend & data",
  languages: "Languages",
  platform: "Platform & distributed",
}
