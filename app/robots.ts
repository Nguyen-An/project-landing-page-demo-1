import type { MetadataRoute } from "next";
import { siteConfig } from "@/src/data/catalog";

export default function robots(): MetadataRoute.Robots { const demo = process.env.NEXT_PUBLIC_DEMO_MODE !== "false"; return { rules: demo ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/" }, sitemap: `${siteConfig.siteUrl}/sitemap.xml` }; }
