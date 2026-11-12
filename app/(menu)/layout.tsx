import { GameMenu } from "@/components/game/GameMenu";
import projects from "@/Data/Projects.json";
import type { Project } from "@/lib/types";

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return <GameMenu projects={projects as Project[]}>{children}</GameMenu>;
}
