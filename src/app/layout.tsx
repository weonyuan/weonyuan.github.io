import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { NAV, SITE } from "@/data/site";
import { getPosts } from "@/lib/blog";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-schibsted",
});

// Runs before first paint: a saved choice wins, otherwise follow the system.
const themeScript = `try{var t=localStorage.getItem("theme");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.role}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  // "./" resolves to the current page, so each page gets its own address.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    // No title or description here: Next.js fills them in from each page's own.
    url: "./",
    siteName: SITE.name,
    locale: "en_US",
    images: [
      { url: "/og.jpg", width: 1200, height: 630, alt: `${SITE.name}, ${SITE.role}` },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#101316" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    jobTitle: SITE.role,
    url: SITE.url,
    sameAs: SITE.social.map((s) => s.href),
    email: SITE.email,
    telephone: SITE.phone,
    address: { "@type": "PostalAddress", addressLocality: "Kirkland", addressRegion: "WA", addressCountry: "USA" },
  };

  // The Blog link appears by itself, before About, with the first published post.
  const nav =
    getPosts().length > 0
      ? [...NAV.slice(0, -1), { href: "/blog", label: "Blog" }, ...NAV.slice(-1)]
      : NAV;

  return (
    <html lang="en" className={schibsted.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <SiteHeader nav={nav} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}