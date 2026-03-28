export const SECTION_IDS = {
  hero: "hero",
  about: "about",
  experience: "experience",
  projects: "projects",
  contact: "contact",
} as const

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS]

export const NAV_LINKS = [
  { href: `#${SECTION_IDS.about}`, label: "About", index: "01" },
  { href: `#${SECTION_IDS.experience}`, label: "Experience", index: "02" },
  { href: `#${SECTION_IDS.projects}`, label: "Projects", index: "03" },
  { href: `#${SECTION_IDS.contact}`, label: "Contact", index: "04" },
] as const
