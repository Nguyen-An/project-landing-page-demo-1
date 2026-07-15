import type { MetadataRoute } from "next";
import { categories, products, siteConfig } from "@/src/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap { const routes = ["", "/products", "/categories", "/deals", "/about", "/contact", "/privacy", "/terms"]; return [...routes.map((route) => ({ url: `${siteConfig.siteUrl}${route}`, lastModified: new Date() })), ...products.map((item) => ({ url: `${siteConfig.siteUrl}/products/${item.slug}`, lastModified: new Date() })), ...categories.map((item) => ({ url: `${siteConfig.siteUrl}/categories/${item.slug}`, lastModified: new Date() }))]; }
