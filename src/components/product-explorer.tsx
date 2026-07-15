"use client";

import { useMemo, useState } from "react";
import { Filter, Search, X } from "lucide-react";
import type { Product, ProductCondition, ProductStatus } from "@/src/types/catalog";
import { categories } from "@/src/data/catalog";
import { ProductGrid } from "./product-card";

export function ProductExplorer({ initialProducts, initialCategory = "all", initialCondition = "all" }: { initialProducts: Product[]; initialCategory?: string; initialCondition?: ProductCondition | "all" }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [condition, setCondition] = useState<ProductCondition | "all">(initialCondition);
  const [status, setStatus] = useState<ProductStatus | "all">("all");
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("vi");
    return initialProducts.filter((product) => {
      const searchable = `${product.name} ${product.brand} ${product.tags.join(" ")} ${product.categoryId}`.toLocaleLowerCase("vi");
      return (!normalized || searchable.includes(normalized)) && (category === "all" || product.categoryId === category) && (condition === "all" || product.condition === condition) && (status === "all" || product.status === status);
    }).sort((a, b) => {
      if (sort === "price-asc") return (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER);
      if (sort === "price-desc") return (b.price ?? -1) - (a.price ?? -1);
      if (sort === "discount") return (b.discountPercent ?? 0) - (a.discountPercent ?? 0);
      return Number(b.featured) - Number(a.featured);
    });
  }, [initialProducts, query, category, condition, status, sort]);

  const reset = () => { setQuery(""); setCategory("all"); setCondition("all"); setStatus("all"); };
  const activeCount = [category, condition, status].filter((item) => item !== "all").length;
  const filters = <div className="filter-groups"><div><h3>Danh mục</h3><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">Tất cả danh mục</option>{categories.map((item) => <option key={item.id} value={item.slug}>{item.name}</option>)}</select></div><div><h3>Tình trạng</h3><select value={condition} onChange={(event) => setCondition(event.target.value as ProductCondition | "all")}><option value="all">Tất cả</option><option value="new">Mới</option><option value="like-new">Hàng lướt</option><option value="used">Đã qua sử dụng</option></select></div><div><h3>Trạng thái</h3><select value={status} onChange={(event) => setStatus(event.target.value as ProductStatus | "all")}><option value="all">Tất cả</option><option value="available">Sẵn sàng tư vấn</option><option value="contact">Liên hệ báo giá</option><option value="coming-soon">Sắp về</option><option value="out-of-stock">Tạm hết hàng</option></select></div><button className="button button--outline" onClick={reset}>Xóa bộ lọc</button></div>;

  return <div className="explorer"><div className="explorer-toolbar"><label className="search-field"><Search size={20} /><span className="sr-only">Tìm sản phẩm</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm sản phẩm bạn cần..." /></label><button className="button button--outline filter-trigger" onClick={() => setFiltersOpen(true)}><Filter size={17} /> Bộ lọc {activeCount ? `(${activeCount})` : ""}</button><label className="sort-field"><span>Sắp xếp</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Nổi bật</option><option value="price-asc">Giá tăng dần</option><option value="price-desc">Giá giảm dần</option><option value="discount">Giảm nhiều nhất</option></select></label></div><div className="explorer-layout"><aside className="filters-desktop">{filters}</aside><div className="results"><p className="result-count">Tìm thấy <strong>{filtered.length}</strong> sản phẩm</p>{filtered.length ? <ProductGrid items={filtered} /> : <div className="empty-state"><Search /><h2>Không tìm thấy sản phẩm</h2><p>Hãy thử từ khóa hoặc bộ lọc khác.</p><button className="button button--primary" onClick={reset}>Xóa bộ lọc</button></div>}</div></div>{filtersOpen ? <div className="filter-overlay" onMouseDown={() => setFiltersOpen(false)}><aside className="filter-drawer" onMouseDown={(event) => event.stopPropagation()}><div><h2>Bộ lọc sản phẩm</h2><button className="icon-button" aria-label="Đóng bộ lọc" onClick={() => setFiltersOpen(false)}><X /></button></div>{filters}<button className="button button--primary" onClick={() => setFiltersOpen(false)}>Xem {filtered.length} sản phẩm</button></aside></div> : null}</div>;
}
