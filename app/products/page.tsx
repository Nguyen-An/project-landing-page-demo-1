import type { Metadata } from "next";
import { ProductExplorer } from "@/src/components/product-explorer";
import { PageHero, TrustBar, YoutubeSection } from "@/src/components/sections";
import { categories, products } from "@/src/data/catalog";
import type { ProductCondition } from "@/src/types/catalog";

export const metadata: Metadata = { title: "Sản phẩm công nghệ", description: "Tìm kiếm và khám phá catalog sản phẩm công nghệ SMARTER TECH.", alternates: { canonical: "/products" } };

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string; condition?: string }> }) {
  const query = await searchParams;
  const initialCategory = categories.some((item) => item.slug === query.category) ? query.category : "all";
  const conditions: ProductCondition[] = ["new", "like-new", "used"];
  const initialCondition = conditions.includes(query.condition as ProductCondition) ? query.condition as ProductCondition : "all";
  return <><PageHero compact eyebrow="CATALOG DEMO" title="Sản phẩm công nghệ" description="Tìm kiếm, lọc và so sánh thiết bị theo nhu cầu, ngân sách và tình trạng sản phẩm." /><section className="section container product-page"><ProductExplorer initialProducts={products} initialCategory={initialCategory} initialCondition={initialCondition} /></section><TrustBar /><YoutubeSection /></>;
}
