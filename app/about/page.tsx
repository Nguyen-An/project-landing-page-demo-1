import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Eye, HeartHandshake, Lightbulb, SearchCheck } from "lucide-react";
import { PageHero, SectionHeading, YoutubeSection } from "@/src/components/sections";

export const metadata: Metadata = { title: "Về chúng tôi", alternates: { canonical: "/about" } };

export default function AboutPage() {
  const values = [[SearchCheck, "Review chân thực", "Nội dung tập trung vào trải nghiệm và nhu cầu thực tế."], [Lightbulb, "Tư vấn đúng nhu cầu", "Gợi ý theo cách dùng và ngân sách thay vì chạy theo cấu hình."], [Eye, "Thông tin rõ ràng", "Tình trạng và giá được trình bày nhất quán, dễ hiểu."], [HeartHandshake, "Cộng đồng & nội dung", "Kết nối catalog với ba kênh công nghệ gần gũi."]] as const;
  return <><PageHero eyebrow="VỀ SMARTER TECH" title="Công nghệ thông minh cho cuộc sống tốt hơn" description="Một hệ sinh thái khám phá sản phẩm, nội dung trải nghiệm và tư vấn qua ba kênh YouTube công nghệ." /><section className="section container"><SectionHeading title="Chúng tôi làm gì?" description="Từ nội dung đến gợi ý sản phẩm, mọi thứ được thiết kế để khách hàng dễ lựa chọn hơn." /><div className="about-grid">{values.map(([Icon, title, text]) => <article key={title}><Icon /><h2>{title}</h2><p>{text}</p></article>)}</div></section><section className="process-band"><div className="container"><SectionHeading title="Từ trải nghiệm đến gợi ý mua hàng" /><ol className="process-list"><li><span>01</span><strong>Trải nghiệm thực tế</strong></li><li><span>02</span><strong>Đánh giá khách quan</strong></li><li><span>03</span><strong>Gợi ý phù hợp</strong></li><li><span>04</span><strong>Tư vấn trực tiếp</strong></li></ol><div className="center-actions"><Link href="/products" className="button button--light">Khám phá sản phẩm <ArrowRight size={17} /></Link></div></div></section><YoutubeSection /></>;
}
