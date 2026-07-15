import type { Product, ProductCondition, ProductStatus } from "@/src/types/catalog";

export function formatCurrencyVND(value: number | null) {
  if (value === null) return "Liên hệ";
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(value);
}

export const conditionLabels: Record<ProductCondition, string> = {
  new: "Mới",
  "like-new": "Hàng lướt",
  used: "Đã qua sử dụng",
};

export const statusLabels: Record<ProductStatus, string> = {
  available: "Sẵn sàng tư vấn",
  contact: "Liên hệ báo giá",
  "coming-soon": "Sắp về",
  "out-of-stock": "Tạm hết hàng",
};

export function productCta(product: Product) {
  return {
    available: "Liên hệ mua sản phẩm",
    contact: "Liên hệ báo giá",
    "coming-soon": "Đăng ký nhận thông tin",
    "out-of-stock": "Xem sản phẩm tương tự",
  }[product.status];
}

export function contactHref(productName?: string) {
  const query = productName ? `?product=${encodeURIComponent(productName)}` : "";
  return `/contact${query}#contact-form`;
}

export function discountedProducts(products: Product[]) {
  return products.filter((product) => product.price && product.originalPrice && product.originalPrice > product.price);
}
