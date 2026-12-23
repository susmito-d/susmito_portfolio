import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/newsreader/opsz.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/lib/theme-provider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BASE_URL, SOCIALS } from "@/lib/site";

const SITE_TITLE = "Susmito Datta — Software builder learning AI engineering";
const SITE_DESCRIPTION =
  "Susmito Datta is a self-taught software builder from Bangladesh. He left university to study AI engineering full time, and shares his projects, learning log and writing in public.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Susmito Datta",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    url: BASE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Susmito Datta",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const personAndWebsiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#person`,
      name: "Susmito Datta",
      alternateName: ["Susmito"],
      description:
        "Self-taught software builder from Bangladesh, studying AI engineering full time and sharing his work in public.",
      knowsAbout: ["Python", "Software development", "Artificial intelligence", "Linux"],
      homeLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: "BD" } },
      url: BASE_URL,
      image: `${BASE_URL}/me.jpg`,
      sameAs: SOCIALS.map((s) => s.href).filter((h) => !h.includes("discord.com")),
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      name: "Susmito Datta",
      alternateName: "Susmito",
      url: BASE_URL,
      author: { "@id": `${BASE_URL}/#person` },
    },
  ],
};

// Sets the saved theme before first paint so dark-mode visitors never see a flash.
const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.setAttribute("data-theme",t==="dark"?"dark":"light")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personAndWebsiteJsonLd) }}
        />
        <ThemeProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Navbar />
            <main id="main" style={{ flex: 1 }}>
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
