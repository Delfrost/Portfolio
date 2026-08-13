import { describe, it, expect } from "vitest";
import { filterProjects, getAllTags } from "../../lib/filters";
import { Project } from "../../lib/types";

const mockProjects: Project[] = [
  {
    id: "p1",
    title: "Project One",
    shortDescription: "Description one",
    techStack: ["React"],
    category: ["Enterprise", "Freelance"],
    status: "live",
  },
  {
    id: "p2",
    title: "Project Two",
    shortDescription: "Description two",
    techStack: ["Unity", "C#"],
    category: ["Game Development"],
    status: "live",
  },
  {
    id: "p3",
    title: "Project Three",
    shortDescription: "Description three",
    techStack: ["ELK", "Python"],
    category: ["Data Analytics", "Infrastructure"],
    status: "live",
  },
];

describe("filterProjects", () => {
  it("returns all projects when activeFilters is empty", () => {
    const result = filterProjects(mockProjects, []);
    expect(result).toHaveLength(3);
  });

  it("returns all projects when activeFilters contains 'All'", () => {
    const result = filterProjects(mockProjects, ["All"]);
    expect(result).toHaveLength(3);
  });

  it("filters correctly by a single tag", () => {
    const result = filterProjects(mockProjects, ["Game Development"]);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("p2");
  });

  it("applies OR logic when multiple active filters are provided", () => {
    const result = filterProjects(mockProjects, ["Game Development", "Enterprise"]);
    expect(result).toHaveLength(2);
    expect(result.map((p) => p.id)).toEqual(["p1", "p2"]);
  });

  it("handles case insensitivity and whitespace", () => {
    const result = filterProjects(mockProjects, ["  game development  "]);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("p2");
  });

  it("returns an empty array when no projects match active filters", () => {
    const result = filterProjects(mockProjects, ["NonExistentCategory"]);
    expect(result).toEqual([]);
  });
});

describe("getAllTags", () => {
  it("extracts unique categories across all projects", () => {
    const tags = getAllTags(mockProjects);
    expect(tags).toContain("Enterprise");
    expect(tags).toContain("Freelance");
    expect(tags).toContain("Game Development");
    expect(tags).toContain("Data Analytics");
    expect(tags).toContain("Infrastructure");
    expect(tags.length).toBe(5);
  });
});
