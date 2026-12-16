import type { Project, ProjectCategory, ProjectStatus } from "./projects";

/**
 * The subset of a project record the registry needs in the browser: everything
 * the grid cards, table rows and search controls read. The long-form case-study
 * fields stay on the server and are fetched when a record window opens.
 */
export interface RegistryEntry {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  category: ProjectCategory;
  status: ProjectStatus;
  tech: string[];
  description: string;
  badge?: string;
  links?: Project["links"];
}

export function toRegistryEntry(project: Project): RegistryEntry {
  return {
    id: project.id,
    title: project.title,
    subtitle: project.subtitle,
    role: project.role,
    category: project.category,
    status: project.status,
    tech: project.tech,
    description: project.description,
    badge: project.badge,
    links: project.links,
  };
}

/** Lowercased haystack for the registry search box. */
export function registrySearchText(entry: RegistryEntry, categoryLabel: string): string {
  return [
    entry.title,
    entry.subtitle,
    entry.description,
    entry.status,
    entry.role,
    categoryLabel,
    ...entry.tech,
  ]
    .join(" ")
    .toLowerCase();
}
