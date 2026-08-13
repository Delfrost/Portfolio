import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/ui/MotionProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anant.dev"),
  title: "Anant Vijay — Portfolio | Software Engineer & Data Analyst",
  description:
    "Portfolio of Anant Vijay — B.Tech CSE (2026, Parul University), Incoming Data Analyst @ Capgemini, Co-Founder & Freelance ERP Architect, Game Developer.",
  keywords: [
    "Anant Vijay",
    "Data Analyst",
    "Software Engineer",
    "Portfolio",
    "Capgemini",
    "Unity Developer",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Anant Vijay" }],
  openGraph: {
    title: "Anant Vijay — Portfolio",
    description:
      "Full-stack software engineering, data analytics infrastructure, and game development projects.",
    type: "website",
    url: "https://anant.dev",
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('portfolio-theme');
                  var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
