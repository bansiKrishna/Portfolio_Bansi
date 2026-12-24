import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "S. Bansi Krishna Achary | Full-Stack Developer & AI Engineer",
  description:
    "Portfolio of S. Bansi Krishna Achary — Computer Science undergraduate at PMEC building scalable full-stack applications with Java, Spring Boot, React, Next.js, and AI/ML systems.",
  keywords: [
    "S. Bansi Krishna Achary",
    "Software Engineer",
    "Java Full-Stack Developer",
    "Spring Boot",
    "Next.js",
    "AI",
    "Machine Learning",
    "RAG",
    "PMEC",
    "Berhampur",
  ],
  authors: [{ name: "S. Bansi Krishna Achary" }],
  openGraph: {
    title: "S. Bansi Krishna Achary | Full-Stack Developer & AI Engineer",
    description:
      "Building intelligent solutions through code. Explore full-stack applications, AI/ML projects, experience, and chat with Bansi AI.",
    type: "website",
    locale: "en_IN",
    siteName: "S. Bansi Krishna Achary Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "S. Bansi Krishna Achary | Full-Stack Developer & AI Engineer",
    description:
      "Computer Science undergraduate building full-stack applications, AI-powered products, and scalable backend systems.",
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("bansi-portfolio-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (stored === "dark" || (!stored && prefersDark)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
