/**
 * Central image paths for the portfolio. Add files under /public/images/... to enable them.
 * Missing files are handled by ImageWithFallback (gradient / initials placeholders).
 */
export const assets = {
  profile: "/images/profile.jpg",
  companies: {
    "NK Securities Research": "/images/companies/nk-securities-research.png",
    "Qi-Cap": "/images/companies/qi-cap.png",
    NIPL: "/images/companies/nipl.png",
  },
  projects: {
    "slurm-ray-quant-platform": "/images/projects/slurm-ray-quant.png",
    "genetic-algorithm-strategy-search": "/images/projects/genetic-algorithm.png",
    "realtime-trading-risk": "/images/projects/trading-risk.png",
    "recruitment-ats-reporting": "/images/projects/recruitment-ats.png",
  },
} as const

export type CompanyAssetKey = keyof typeof assets.companies
export type ProjectAssetKey = keyof typeof assets.projects

export function getCompanyLogoPath(company: string): string | undefined {
  const path = assets.companies[company as CompanyAssetKey]
  return path ?? undefined
}

export function getProjectImagePath(slug: string): string | undefined {
  const path = assets.projects[slug as ProjectAssetKey]
  return path ?? undefined
}
