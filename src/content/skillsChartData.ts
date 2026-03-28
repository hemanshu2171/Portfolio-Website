import {
  skillCategoryLabels,
  skills,
  type SkillCategory,
} from "@/content/skills"

/** Bubble radius weight; replace with proficiency / years when you calibrate. */
export const DEFAULT_SKILL_VALUE = 10

export interface SkillBubbleDatum {
  name: string
  value: number
  /** Optional; when set, tooltip shows real years. */
  experienceYears?: number
}

export interface SkillBubbleGroup {
  name: string
  data: SkillBubbleDatum[]
}

const CATEGORY_ORDER: SkillCategory[] = [
  "frontend",
  "backend",
  "languages",
  "platform",
]

export function buildSkillsChartData(
  value: number = DEFAULT_SKILL_VALUE
): SkillBubbleGroup[] {
  const map = new Map<SkillCategory, SkillBubbleDatum[]>()
  for (const s of skills) {
    const list = map.get(s.category) ?? []
    list.push({ name: s.name, value })
    map.set(s.category, list)
  }
  return CATEGORY_ORDER.map((cat) => ({
    name: skillCategoryLabels[cat],
    data: map.get(cat) ?? [],
  })).filter((g) => g.data.length > 0)
}

export const skillsChartData: SkillBubbleGroup[] = buildSkillsChartData()
