import Link from "next/link";
import { ArrowRight, CheckCircle2, CircleDollarSign, CirclePlay, Headphones, PackageCheck, ShieldCheck, Sparkles } from "lucide-react";
import { categories, channels, products } from "@/src/data/catalog";
import { DeviceVisual, HeroDevices } from "./device-visual";
import { ProductGrid } from "./product-card";

export function PageHero({ eyebrow, title, description, compact = false }: { eyebrow?: string; title: string; description: string; compact?: boolean }) {
  return <section className={`page-hero ${compact ? "page-hero--compact" : ""}`}><div className="container page-hero__grid"><div>{eyebrow ? <p className="hero-eyebrow">{eyebrow}</p> : null}<h1>{title}</h1><p>{description}</p><div className="hero-actions"><Link href="/products" className="button button--primary">Khám phá sản phẩm <ArrowRight size={18} /></Link><Link href="/deals" className="button button--ghost">Xem ưu đãi</Link></div></div><HeroDevices /></div></section>;
}

export function TrustBar() {
  const items = [[PackageCheck, "Thông tin rõ ràng", "Dễ dàng so sánh"], [CircleDollarSign, "Giá minh bạch", "Dữ liệu demo dễ thay"], [Headphones, "Hỗ trợ tận tâm", "Tư vấn trực tiếp"], [ShieldCheck, "Kiểm tra kỹ", "Trước khi giới thiệu"]] as const;
  return <div className="trust-bar"><div className="container trust-grid">{items.map(([Icon, title, text]) => <div key={title}><Icon /><span><strong>{title}</strong><small>{text}</small></span></div>)}</div></div>;
}

export function SectionHeading({ title, description, href, linkText = "Xem tất cả" }: { title: string; description?: string; href?: string; linkText?: string }) {
  return <div className="section-heading"><div><h2>{title}</h2>{description ? <p>{description}</p> : null}</div>{href ? <Link href={href}>{linkText} <ArrowRight size={16} /></Link> : null}</div>;
}

export function CategorySection({ limit = 8 }: { limit?: number }) {
  return <section className="section container"><SectionHeading title="Danh mục sản phẩm" description="Tìm thiết bị phù hợp theo nhu cầu của bạn" href="/categories" linkText="Xem tất cả danh mục" /><div className="category-grid">{categories.slice(0, limit).map((category) => <Link href={`/categories/${category.slug}`} className="category-card" key={category.id}><DeviceVisual type={category.icon} label={category.name} compact /><h3>{category.name}</h3><p>{category.shortDescription}</p><span>Khám phá <ArrowRight size={15} /></span></Link>)}</div></section>;
}

export function FeaturedProducts({ title = "Sản phẩm nổi bật", items = products.filter((item) => item.featured) }: { title?: string; items?: typeof products }) {
  return <section className="section container"><SectionHeading title={title} description="Những thiết bị đáng chú ý trong catalog demo" href="/products" /><ProductGrid items={items.slice(0, 6)} /></section>;
}

export function ValueSection() {
  const values = [[CheckCircle2, "Sản phẩm được chọn lọc", "Thông tin vừa đủ để bạn ra quyết định."], [CircleDollarSign, "Giá bán rõ ràng", "Hiển thị nhất quán theo từng trạng thái."], [Headphones, "Hỗ trợ tư vấn", "Kết nối trực tiếp khi bạn cần hỏi thêm."], [Sparkles, "Nội dung thực tế", "Tham khảo trải nghiệm từ hệ sinh thái kênh."]] as const;
  return <section className="value-band"><div className="container"><SectionHeading title="Vì sao chọn SMARTER TECH?" description="Một trải nghiệm catalog gọn gàng, dễ hiểu và đáng tin cậy" /><div className="value-grid">{values.map(([Icon, title, description]) => <article key={title}><Icon /><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>;
}

export function YoutubeSection() {
  return <section id="youtube" className="youtube-section"><div className="container"><SectionHeading title="Khám phá hệ sinh thái YouTube" description="Nội dung công nghệ thực tế, dễ hiểu và hữu ích trước khi bạn lựa chọn sản phẩm." /><div className="channel-grid">{channels.map((channel, index) => { const configured = channel.youtubeUrl.startsWith("http"); return <article className="channel-card" key={channel.id}><div className={`channel-logo channel-logo--${index + 1}`}>{channel.name.split(" ").map((word) => word[0]).join("").slice(0, 3)}</div><div><h3>{channel.name}</h3><span>{channel.handle}</span><p>{channel.description}</p><div className="tag-row">{channel.tags.slice(0, 3).map((tag) => <small key={tag}>{tag}</small>)}</div></div>{configured ? <a className="button button--youtube" href={channel.youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label={`Xem ${channel.name} trên YouTube`}><CirclePlay size={17} /> Xem kênh trên YouTube</a> : <span className="button button--youtube button--disabled" aria-disabled="true"><CirclePlay size={17} /> URL đang cập nhật</span>}</article>; })}</div></div></section>;
}

export function Newsletter() {
  return <section className="newsletter"><div className="container newsletter-inner"><div><strong>Nhận thông tin sản phẩm mới</strong><span>Cập nhật sản phẩm, ưu đãi và nội dung mới.</span></div><form action="#"><label className="sr-only" htmlFor="newsletter-email">Email</label><input id="newsletter-email" type="email" placeholder="Email của bạn" required /><button className="button button--light" type="submit">Đăng ký</button></form></div></section>;
}
