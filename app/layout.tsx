import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { Footer, Header } from "@/src/components/site-shell";
import { siteConfig } from "@/src/data/catalog";
import "./globals.css";

const font = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700", "800"], variable: "--font-be-vietnam" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: "SMARTER TECH", template: "%s | SMARTER TECH" },
  description: siteConfig.description,
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "SMARTER TECH", description: siteConfig.description, type: "website", locale: "vi_VN" },
  twitter: { card: "summary_large_image", title: "SMARTER TECH", description: siteConfig.description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = { "@context": "https://schema.org", "@type": "Organization", name: siteConfig.name, url: siteConfig.siteUrl, email: siteConfig.email };
  return <html lang="vi"><body className={font.variable}><Header /><main>{children}</main><Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} /></body></html>;
}
