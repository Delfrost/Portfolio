import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getCategoryAccent(categories: string[]): "web" | "game" | "data" {
  if (categories.some((c) => c.toLowerCase().includes("game"))) {
    return "game";
  }
  if (
    categories.some((c) =>
      ["data", "analytics", "infrastructure", "machine learning", "ml"].some((term) =>
        c.toLowerCase().includes(term)
      )
    )
  ) {
    return "data";
  }
  return "web";
}

export function getAccentColorVar(accent: "web" | "game" | "data" | string): string {
  switch (accent) {
    case "game":
      return "var(--accent-game)";
    case "data":
      return "var(--accent-data)";
    case "web":
    default:
      return "var(--accent-web)";
  }
}
