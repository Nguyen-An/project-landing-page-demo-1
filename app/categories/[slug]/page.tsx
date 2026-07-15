import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeviceVisual } from "@/src/components/device-visual";
import { FaqList } from "@/src/components/contact-form";
import { ProductGrid } from "@/src/components/product-card";
import { SectionHeading, YoutubeSection } from "@/src/components/sections";
import { categories, faqs, products } from "@/src/data/catalog";

export function generateStaticParams() { return categories.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const category = categories.find((item) => item.slug === slug); return category ? { title: category.seoTitle, description: category.seoDescription, alternates: { canonical: `/categories/${slug}` } } : {}; }

export default async function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const category = categories.find((item) => item.slug === slug); if (!category) notFound();
  const items = products.filter((item) => item.categoryId === category.slug);
  return <><section className="category-hero"><div className="container"><div><nav className="breadcrumbs"><Link href="/">Trang chủ</Link><span>/</span><Link href="/categories">Danh mục</Link><span>/</span><span>{category.name}</span></nav><p className="hero-eyebrow">DANH MỤC SẢN PHẨM</p><h1>{category.name}</h1><p>{category.description}</p></div><DeviceVisual type={category.icon} label={category.name} /></div></section><section className="section container"><SectionHeading title={`${items.length} sản phẩm ${category.name.toLowerCase()}`} description="Giá và tình trạng đang được dùng để trình diễn giao diện catalog." /><ProductGrid items={items} /></section><section className="section container editorial-copy"><h2>Chọn {category.name.toLowerCase()} phù hợp</h2><p>{category.description} SMARTER TECH sắp xếp các lựa chọn theo tình trạng và mức giá để việc tham khảo dễ dàng hơn. Khi cần thông tin chi tiết, khách hàng có thể gửi yêu cầu tư vấn trực tiếp.</p><FaqList items={faqs.slice(0, 3)} /></section><YoutubeSection /></>;
}
