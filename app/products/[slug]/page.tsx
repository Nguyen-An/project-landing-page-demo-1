import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { DeviceVisual } from "@/src/components/device-visual";
import { ProductGrid } from "@/src/components/product-card";
import { SectionHeading, YoutubeSection } from "@/src/components/sections";
import { categories, products } from "@/src/data/catalog";
import { conditionLabels, contactHref, formatCurrencyVND, productCta, statusLabels } from "@/src/lib/catalog";

export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const product = products.find((item) => item.slug === slug); return product ? { title: product.name, description: product.shortDescription, alternates: { canonical: `/products/${slug}` } } : {}; }

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const category = categories.find((item) => item.slug === product.categoryId);
  const related = products.filter((item) => item.categoryId === product.categoryId && item.id !== product.id).slice(0, 4);
  return <><section className="section container detail-page"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Trang chủ</Link><span>/</span><Link href="/products">Sản phẩm</Link><span>/</span><span>{product.name}</span></nav><div className="product-detail"><div><DeviceVisual type={category?.icon} label={product.name} /></div><div className="product-summary"><p className="hero-eyebrow">{category?.name} · {product.brand}</p><h1>{product.name}</h1><p className="lead">{product.shortDescription}</p><div className="summary-tags"><span>{conditionLabels[product.condition]}</span><span>{statusLabels[product.status]}</span></div><div className="detail-price"><strong>{product.status === "coming-soon" ? "Sắp về" : product.status === "out-of-stock" ? "Tạm hết hàng" : formatCurrencyVND(product.price)}</strong>{product.originalPrice && product.price ? <del>{formatCurrencyVND(product.originalPrice)}</del> : null}</div><ul>{product.highlights.map((item) => <li key={item}><Check />{item}</li>)}</ul><Link href={product.status === "out-of-stock" ? "#related" : contactHref(product.name)} className="button button--primary detail-cta"><MessageCircle size={18} />{productCta(product)}</Link><small>Dữ liệu sản phẩm và giá trong bản demo chỉ mang tính minh họa.</small></div></div><div className="detail-content"><article><h2>Mô tả sản phẩm</h2><p>{product.description}</p><p>Phiên bản trình diễn tập trung vào cách khách hàng khám phá thông tin và gửi yêu cầu tư vấn. Thông tin thương mại thực tế sẽ được cập nhật ở giai đoạn sau.</p></article><aside><h2>Thông số tham khảo</h2><table><tbody>{product.specifications.map((spec) => <tr key={spec.label}><th>{spec.label}</th><td>{spec.value}</td></tr>)}<tr><th>Bảo hành</th><td>{product.warranty}</td></tr></tbody></table></aside></div><Link href="/products" className="back-link"><ArrowLeft size={17} /> Quay lại catalog</Link></section>{related.length ? <section id="related" className="section container"><SectionHeading title="Sản phẩm tương tự" /><ProductGrid items={related} /></section> : null}<YoutubeSection /></>;
}
