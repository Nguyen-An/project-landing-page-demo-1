import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgePercent } from "lucide-react";
import { ProductGrid } from "@/src/components/product-card";
import { Newsletter, PageHero, SectionHeading, TrustBar, YoutubeSection } from "@/src/components/sections";
import { deals, products } from "@/src/data/catalog";
import { discountedProducts } from "@/src/lib/catalog";

export const metadata: Metadata = { title: "Ưu đãi công nghệ", alternates: { canonical: "/deals" } };

export default function DealsPage() {
  const saleProducts = discountedProducts(products);
  return <><PageHero eyebrow="DEAL ĐÁNG CHÚ Ý" title="Săn ưu đãi công nghệ" description="Khám phá các lựa chọn có mức giá minh họa hấp dẫn trong catalog SMARTER TECH." /><section className="section container"><SectionHeading title="Ưu đãi nổi bật" description="Các nhóm deal được cấu hình để dễ cập nhật khi có dữ liệu thật" /><div className="deal-grid">{deals.map((deal) => <Link href={deal.href} key={deal.id}><BadgePercent /><span>{deal.discountText}</span><h2>{deal.title}</h2><p>{deal.description}</p><strong>Khám phá <ArrowRight size={16} /></strong></Link>)}</div></section><section className="section container"><SectionHeading title="Sản phẩm đang giảm giá" href="/products" /><ProductGrid items={saleProducts.slice(0, 8)} /></section><section className="section container"><SectionHeading title="Hàng lướt giá tốt" /><ProductGrid items={products.filter((item) => item.condition === "like-new").slice(0, 4)} /></section><TrustBar /><YoutubeSection /><Newsletter /></>;
}
