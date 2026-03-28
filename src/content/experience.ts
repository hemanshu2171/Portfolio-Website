export interface Experience {
  company: string
  role: string
  start: string
  end: string
  highlights: string[]
}

export const experiences: Experience[] = [
  {
    company: "NK Securities Research",
    role: "Backend Engineer",
    start: "Oct 2025",
    end: "Present",
    highlights: [
      "Built a configuration-driven Slurm job orchestration tool that generates and submits batches of compute jobs for quantitative strategy evaluation.",
      "Implemented a genetic-algorithm parameter search framework, reducing strategy exploration from roughly 4 trillion combinations to ~1.6k targeted evaluations.",
      "Developed Ray-based distributed pipelines to parallelize processing of ~800 MB compressed datasets across multiple nodes.",
      "Optimized regex-heavy extraction and dataframe generation with multithreading and multiprocessing, reaching ~10 large files per minute.",
      "Distributed decompression across Ray workers to ease I/O bottlenecks and improve concurrent dataset throughput.",
      "Integrated Slack-based monitoring and alerting for long-running experiments and job failures.",
    ],
  },
  {
    company: "Qi-Cap",
    role: "Member Technical Staff",
    start: "Jul 2023",
    end: "Oct 2025",
    highlights: [
      "Developed backend services for a real-time trading platform processing up to ~1M trade events per day.",
      "Designed Kafka streaming pipelines with ~10 partitions and distributed consumers for parallel ingestion at high daily volume.",
      "Built microservices for trade aggregation and real-time exposure computation across hierarchical trading entities.",
      "Enabled hierarchical risk aggregation so user-, desk-, and firm-level exposure update in real time on every trade.",
      "Improved performance-critical risk APIs, reducing latency on key endpoints by ~5×.",
      "Integrated TradingView charting with WebSockets and TimescaleDB for live visualization of market data streams.",
      "Created cross-database pipelines spanning MySQL, PostgreSQL, and MongoDB to power analytics and reporting.",
    ],
  },
  {
    company: "NIPL",
    role: "Full Stack Intern",
    start: "Dec 2021",
    end: "Jun 2022",
    highlights: [
      "Contributed to a customer-facing recruitment platform supporting hundreds of recruiters and thousands of candidate applications.",
      "Designed REST APIs in Node.js and Express using MVC patterns with filtering, pagination, and reporting across large application volumes.",
      "Improved read performance ~5× by adding MongoDB indexes and Redis caching for frequently accessed data.",
      "Delivered server-side Excel export flows that generated reports from datasets in under 500ms.",
    ],
  },
]
