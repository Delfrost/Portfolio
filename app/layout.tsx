import type { Metadata } from "next";
import "./globals.css";
import "./game-world.css";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { GameUiProvider } from "@/components/ui/GameScreenOverlay";

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/Delfrost"),
  title: "Anant Vijay — Game Developer & Software Engineer",
  description:
    "Enter the world of Anant Vijay, game developer and software engineer. Explore Unity games, arcade experiments, interactive systems, and full-stack projects.",
  keywords: [
    "Anant Vijay",
    "Game Developer",
    "Software Engineer",
    "Data Analyst",
    "Capgemini",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "Python",
    "FastAPI",
    "ELK Stack",
    "YOLO",
  ],
  authors: [{ name: "Anant Vijay", url: "https://github.com/Delfrost" }],
  openGraph: {
    title: "Anant Vijay — Game Developer & Software Engineer",
    description:
      "Games, interactive worlds, and the systems behind the play.",
    type: "website",
    url: "https://github.com/Delfrost",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="dark"
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Chakra+Petch:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Press+Start+2P&family=Share+Tech+Mono&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme');
                  var theme = stored || 'dark';
                  document.documentElement.setAttribute('data-theme', theme);
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased min-h-screen bg-background text-foreground font-sans selection:bg-red-500 selection:text-white">
        <MotionProvider>
          <GameUiProvider>{children}</GameUiProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
