import { notFound } from "next/navigation";
import { GameDestination } from "@/components/game/GameDestination";
import { MENU_ITEMS, SCENES, type DestinationScreen } from "@/lib/game-menu";
import projects from "@/Data/Projects.json";
import skills from "@/Data/Skills.json";
import timeline from "@/Data/Timeline.json";
import type { Project, SkillCategory, TimelineEntry } from "@/lib/types";

type Props = { params: Promise<{ screen: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return MENU_ITEMS.filter(item => item.id !== "title").map(item => ({ screen: item.id }));
}
export async function generateMetadata({ params }: Props) {
  const { screen } = await params;
  const item = MENU_ITEMS.find(item => item.id === screen);
  return { title: item ? `${item.label} — Anant Vijay` : "Screen not found — Anant Vijay", description: item?.subtitle };
}
export default async function Destination({ params }: Props) {
  const { screen } = await params;
  if (screen === "title" || !(screen in SCENES) || !MENU_ITEMS.some(item => item.id === screen)) notFound();
  return <GameDestination screen={screen as DestinationScreen} projects={projects as Project[]}
    skills={skills as SkillCategory[]} timeline={timeline as TimelineEntry[]} />;
}
