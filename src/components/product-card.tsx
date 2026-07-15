import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/src/data/catalog";
import { conditionLabels, formatCurrencyVND, statusLabels } from "@/src/lib/catalog";
import type { Product } from "@/src/types/catalog";
import { DeviceVisual } from "./device-visual";

export function ProductCard({ product }: { product: Product }) {
  const category = categories.find((item) => item.slug === product.categoryId);
  return (
    <article className="product-card">
      <div className="product-badges">
        {product.discountPercent ? <span className="badge badge--sale">-{product.discountPercent}%</span> : null}
        {product.isNew ? <span className="badge">Mới</span> : null}
        {product.isHot ? <span className="badge badge--hot">Hot</span> : null}
      </div>
      <Link href={`/products/${product.slug}`} className="product-visual-link" aria-label={`Xem ${product.name}`}>
        <DeviceVisual type={category?.icon} label={product.brand} compact />
      </Link>
      <div className="product-card__body">
        <p className="eyebrow">{category?.name} · {conditionLabels[product.condition]}</p>
        <h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
        <p className="product-status">{statusLabels[product.status]}</p>
        <div className="price-row">
          <strong>{product.status === "coming-soon" ? "Sắp về" : product.status === "out-of-stock" ? "Tạm hết hàng" : formatCurrencyVND(product.price)}</strong>
          {product.originalPrice && product.price ? <del>{formatCurrencyVND(product.originalPrice)}</del> : null}
        </div>
        <Link href={`/products/${product.slug}`} className="card-link">Xem chi tiết <ArrowUpRight size={16} /></Link>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
