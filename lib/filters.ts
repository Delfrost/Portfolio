import { Project } from "./types";

/**
 * Filter projects using OR logic across selected active filters.
 * Returns all projects if activeFilters is empty or includes "All".
 */
export function filterProjects(
  projects: Project[],
  activeFilters: string[]
): Project[] {
  if (
    !activeFilters ||
    activeFilters.length === 0 ||
    activeFilters.some((f) => f.toLowerCase() === "all")
  ) {
    return projects;
  }

  const normalizedActive = activeFilters.map((f) => f.trim().toLowerCase());

  return projects.filter((project) => {
    if (!project.category || !Array.isArray(project.category)) {
      return false;
    }
    return project.category.some((cat) =>
      normalizedActive.includes(cat.trim().toLowerCase())
    );
  });
}

/**
 * Extract all unique categories across all projects, preserving clean casing.
 */
export function getAllTags(projects: Project[]): string[] {
  const tagSet = new Set<string>();
  projects.forEach((project) => {
    project.category?.forEach((cat) => {
      if (cat) tagSet.add(cat.trim());
    });
  });
  return Array.from(tagSet);
}
