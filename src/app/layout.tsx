import type { Metadata, Viewport } from "next";
import { DM_Sans, Doto, DotGothic16, Silkscreen } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const doto = Doto({
  subsets: ["latin"],
  variable: "--font-dot",
  display: "swap",
});

const arcade = Silkscreen({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-arcade",
  display: "swap",
});

const dotGothic16 = DotGothic16({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gothic",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0808",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: "Parmeshar Azeez Singh Bawa — Developer, Founder & Student",
  description:
    "Computer Engineering student at Thapar, founder of Zyreon and Google Gemini Student Ambassador. Explore my AI and software projects, experience, open-source work, and writing on Still Building.",
  applicationName: "Parmeshar",
  authors: [{ name: "Parmeshar", url: "https://github.com/parmesharazeez" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${dmSans.variable} ${doto.variable} ${dotGothic16.variable} ${arcade.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen overflow-x-hidden antialiased selection:bg-[#f52027]/50 selection:text-white"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100000] focus:rounded-lg focus:border focus:border-red-500/60 focus:bg-[#0e0b0b] focus:px-4 focus:py-2 focus:text-sm focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
