/** Single source of truth for the page's narrative order — nav, scroll rail, and App all read this. */
export const SECTIONS = [
  { id: "index", index: "01", label: "Index" },
  { id: "work", index: "02", label: "Selected Work" },
  { id: "research", index: "03", label: "Research" },
  { id: "leadership", index: "04", label: "Leadership" },
  { id: "experience", index: "05", label: "Experience" },
  { id: "stack", index: "06", label: "Stack" },
  { id: "writing", index: "07", label: "Writing" },
  { id: "contact", index: "08", label: "Contact" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];
