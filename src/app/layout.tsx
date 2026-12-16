import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";
import { SITE_META } from "@/data/profile";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://nihar.dev");

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const mrsSaintDelafield = Mrs_Saint_Delafield({
  weight: "400",
  variable: "--font-signature",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_META.title,
  description: SITE_META.description,
  keywords: [
    "Nihar Ranjan Mohapatra",
    "Full Stack Developer",
    "Next.js Developer",
    "Three.js Portfolio",
    "Bhubaneswar India",
    "Cyfen Labs",
    "AI",
    "Cybersecurity",
    "Quantum Computing",
  ],
  authors: [{ name: SITE_META.author }],
  creator: SITE_META.author,
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: SITE_META.title,
    description: SITE_META.description,
    siteName: "Nihar Ranjan Mohapatra Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.title,
    description: SITE_META.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#05070f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${jetbrainsMono.variable} ${mrsSaintDelafield.variable}`}
    >
      <body className="min-h-[100dvh] bg-[var(--bg-void)] text-[var(--text-main)] font-sans antialiased selection:bg-[#f5a54a]/30 selection:text-[var(--text-main)] overflow-x-hidden">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
