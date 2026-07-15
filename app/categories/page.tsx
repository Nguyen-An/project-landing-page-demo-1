import type { Metadata } from "next";
import Link from "next/link";
import { Gift, Laptop, Sparkles, Tag } from "lucide-react";
import { CategorySection, FeaturedProducts, PageHero, YoutubeSection } from "@/src/components/sections";

export const metadata: Metadata = { title: "Danh mục công nghệ", alternates: { canonical: "/categories" } };

export default function CategoriesPage() {
  const needs = [[Tag, "Công nghệ giá tốt", "/products?condition=like-new"], [Sparkles, "Hàng lướt", "/products?condition=like-new"], [Gift, "Quà tặng công nghệ", "/categories/accessory"], [Laptop, "Thiết bị làm việc", "/categories/tablet"]] as const;
  return <><PageHero compact eyebrow="KHÁM PHÁ THEO NHU CẦU" title="Danh mục công nghệ" description="Từ thiết bị đeo, smartphone đến gaming và phụ kiện, mọi lựa chọn đều được sắp xếp gọn gàng." /><CategorySection /><section className="section container"><h2>Chọn theo nhu cầu</h2><div className="need-grid">{needs.map(([Icon, title, href]) => <Link href={href} key={title}><Icon /><strong>{title}</strong><span>Xem gợi ý phù hợp</span></Link>)}</div></section><FeaturedProducts /><YoutubeSection /></>;
}
