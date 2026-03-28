export interface Project {
  /** Stable key for /content/assets.ts project images */
  slug: string
  title: string
  description: string
  stack: string[]
  /** Employer or context; case-study style highlights (not public repos). */
  context?: string
  githubUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    slug: "slurm-ray-quant-platform",
    title: "Slurm & Ray quant research platform",
    context: "NK Securities Research",
    description:
      "End-to-end compute workflows for strategy research: Slurm-driven job generation, Ray-backed parallel ingestion of large compressed datasets, and Slack alerts for long-running experiments.",
    stack: ["Python", "Ray", "Slurm", "Slack API"],
  },
  {
    slug: "genetic-algorithm-strategy-search",
    title: "Genetic algorithm strategy search",
    context: "NK Securities Research",
    description:
      "Parameter search framework that replaces exhaustive enumeration by evolving candidate sets—shrinking exploration from trillions of combinations to roughly 1.6k high-signal evaluations.",
    stack: ["Python", "Distributed compute", "Slurm"],
  },
  {
    slug: "realtime-trading-risk",
    title: "Real-time trading & risk platform",
    context: "Qi-Cap",
    description:
      "Event-driven backend for ~1M daily trade events: Kafka partitions and consumers for parallel ingestion, microservices for aggregation and hierarchical exposure, and ~5× faster risk APIs.",
    stack: [
      "Node.js",
      "Kafka",
      "WebSockets",
      "TimescaleDB",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    slug: "recruitment-ats-reporting",
    title: "Recruitment ATS & reporting",
    context: "NIPL",
    description:
      "Full stack features for job postings and application tracking at scale—REST APIs with filtering and pagination, Redis-backed caching, MongoDB indexing, and sub-500ms Excel exports.",
    stack: ["Node.js", "Express", "MongoDB", "Redis"],
  },
]
