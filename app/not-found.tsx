import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";

export default function NotFound() {
  return <main className="game-shell game-not-found">
    <Gamepad2 size={42} strokeWidth={1} aria-hidden="true" />
    <p className="eyebrow">404 / OUTSIDE THE MAP</p>
    <h1>A wrong turn.<br />A new checkpoint.</h1>
    <p>This page isn’t part of the world yet. Head back to the menu and choose your next adventure.</p>
    <Link href="/" className="game-action"><ArrowLeft size={16} aria-hidden="true" /> Return to main menu</Link>
  </main>;
}
