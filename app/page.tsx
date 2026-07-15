import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategorySection, FeaturedProducts, Newsletter, PageHero, TrustBar, ValueSection, YoutubeSection } from "@/src/components/sections";

export const metadata: Metadata = { title: "Công nghệ tốt hơn - Giá trị hơn", alternates: { canonical: "/" } };

export default function HomePage() {
  return <>
    <PageHero eyebrow="SMARTER TECH CATALOG" title="Công nghệ tốt hơn - Giá trị hơn" description="Khám phá sản phẩm công nghệ, hàng lướt chất lượng và phụ kiện tiện ích với thông tin rõ ràng, dễ so sánh." />
    <TrustBar />
    <CategorySection />
    <FeaturedProducts />
    <ValueSection />
    <section className="deal-banner"><div className="container"><div><span>HÀNG LƯỚT ĐÁNG CHÚ Ý</span><h2>Khám phá công nghệ giá tốt</h2><p>Những thiết bị đã qua sử dụng được mô tả tình trạng rõ ràng, giúp bạn cân đối trải nghiệm và ngân sách.</p></div><Link href="/products?condition=like-new" className="button button--light">Xem sản phẩm giá tốt <ArrowRight size={18} /></Link></div></section>
    <YoutubeSection /><Newsletter />
  </>;
}
