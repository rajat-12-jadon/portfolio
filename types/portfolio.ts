export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "achievements"
  | "contact";

export interface NavItem {
  id: SectionId;
  label: string;
}
