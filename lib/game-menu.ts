export const MENU_ITEMS = [
  { id: "title", label: "Main menu", subtitle: "Every great game starts somewhere." },
  { id: "projects", label: "Select a project", subtitle: "Small experiments. Complete worlds. Real systems." },
  { id: "about", label: "Meet the developer", subtitle: "The person behind the player experience." },
  { id: "skills", label: "Skill inventory", subtitle: "The tools I bring to the next adventure." },
  { id: "experience", label: "My journey", subtitle: "A few checkpoints along the way." },
  { id: "contact", label: "Start a co-op", subtitle: "Good things are built together." },
  { id: "options", label: "Options", subtitle: "Make yourself at home." },
] as const;
export type MenuScreen = (typeof MENU_ITEMS)[number]["id"];
export type DestinationScreen = Exclude<MenuScreen, "title">;
export function screenHref(screen: MenuScreen): string {
  return screen === "title" ? "/" : `/${screen}`;
}
export function screenFromPath(path: string): MenuScreen {
  const normalized = path.replace(/\/+$/, "") || "/";
  return MENU_ITEMS.find(item => screenHref(item.id) === normalized)?.id ?? "title";
}
// Focal points in the original artwork preserve the sense of moving around one room.
export const SCENES = {
  title: { name: "The developer’s hideout", object: "HIDEOUT", x: .5, y: .5, scale: 1 },
  projects: { name: "The workstation", object: "WORKSTATION", x: .703, y: .425, scale: 4.8 },
  about: { name: "The personnel file", object: "PERSONNEL FILE", x: .66, y: .22, scale: 2.7 },
  skills: { name: "The workbench", object: "TOOL INVENTORY", x: .48, y: .72, scale: 2.4 },
  experience: { name: "The field journal", object: "FIELD JOURNAL", x: .48, y: .2, scale: 2.5 },
  contact: { name: "The radio room", object: "RADIO CONSOLE", x: .645, y: .065, scale: 3 },
  options: { name: "The control panel", object: "CONTROL PANEL", x: .845, y: .5, scale: 2.7 },
} as const;
export function cameraPose(screen: MenuScreen, width: number, height: number) {
  const scene = SCENES[screen];
  if (screen === "title") return { x: 0, y: 0, scale: 1 };
  const cover = Math.max(width / 1672, height / 941);
  const artWidth = 1672 * cover;
  const artHeight = 941 * cover;
  const pointX = (width - artWidth) * .65 + artWidth * scene.x;
  const pointY = (height - artHeight) * .5 + artHeight * scene.y;
  const limitX = width * (scene.scale - 1) / 2;
  const limitY = height * (scene.scale - 1) / 2;
  return {
    x: Math.max(-limitX, Math.min(limitX, (width / 2 - pointX) * scene.scale)),
    y: Math.max(-limitY, Math.min(limitY, (height / 2 - pointY) * scene.scale)),
    scale: scene.scale,
  };
}
export function screenFromHash(hash: string): MenuScreen {
  return MENU_ITEMS.find(item => item.id === hash.replace(/^#/, ""))?.id ?? "title";
}
export function nextMenuIndex(index: number, direction: number): number {
  return (index + direction + MENU_ITEMS.length) % MENU_ITEMS.length;
}
