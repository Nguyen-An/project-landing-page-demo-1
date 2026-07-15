import type { Metadata } from "next";
import { CirclePlay, Clock, Mail, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import { ContactForm, FaqList } from "@/src/components/contact-form";
import { PageHero, SectionHeading, YoutubeSection } from "@/src/components/sections";
import { faqs, siteConfig } from "@/src/data/catalog";

export const metadata: Metadata = { title: "Liên hệ", description: "Liên hệ SMARTER TECH để hỏi thông tin và tư vấn sản phẩm công nghệ.", alternates: { canonical: "/contact" } };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product = "" } = await searchParams;
  const contacts = [[Phone, "Hotline", siteConfig.phone, `tel:${siteConfig.phone.replace(/\s/g, "")}`], [MessageCircle, "Zalo", "Nhắn tin trực tiếp", siteConfig.zaloUrl], [Share2, "Facebook", "SMARTER TECH", siteConfig.facebookUrl], [Mail, "Email", siteConfig.email, `mailto:${siteConfig.email}`], [CirclePlay, "YouTube", "Ba kênh công nghệ", siteConfig.youtubeHubUrl]] as const;
  return <><PageHero compact eyebrow="HỖ TRỢ & TƯ VẤN" title="Liên hệ với chúng tôi" description="Gửi nhu cầu để được hỗ trợ lựa chọn sản phẩm và giải đáp thông tin nhanh chóng." /><section className="contact-strip container">{contacts.map(([Icon, title, text, href]) => <a href={href} key={title}><Icon /><span><strong>{title}</strong><small>{text}</small></span></a>)}</section><section id="contact-form" className="section container contact-layout"><div><SectionHeading title="Gửi yêu cầu liên hệ" description="Thông tin chỉ được xử lý mô phỏng trong bản demo." /><ContactForm defaultProduct={product} /></div><aside className="contact-info"><h2>Thông tin SMARTER TECH</h2><div><Clock /><span><strong>Giờ làm việc</strong><small>08:00 - 22:00, tất cả các ngày</small></span></div><div><MapPin /><span><strong>Địa chỉ</strong><small>{siteConfig.address}</small></span></div><div className="map-placeholder"><MapPin /><strong>Vị trí cửa hàng</strong><span>Map placeholder cho bản demo</span></div></aside></section><section className="section container"><SectionHeading title="Câu hỏi thường gặp" /><FaqList items={faqs} /></section><YoutubeSection /></>;
}
