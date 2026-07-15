import type { Category, Channel, Deal, Product, SiteConfig } from "@/src/types/catalog";

export const DEMO_DATA = true;

export const siteConfig: SiteConfig = {
  name: "SMARTER TECH",
  description: "Công nghệ tốt hơn - Giá trị hơn",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  phone: "1900 1234",
  email: "hello@smartertech.demo",
  address: "TP. Hồ Chí Minh, Việt Nam",
  zaloUrl: process.env.NEXT_PUBLIC_ZALO_URL || "#contact-form",
  facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL || "#contact-form",
  youtubeHubUrl: process.env.NEXT_PUBLIC_YOUTUBE_HUB_URL || "#youtube",
};

export const categories: Category[] = [
  ["smartwatch", "Smartwatch", "Đồng hồ thông minh", "Theo dõi sức khỏe, luyện tập và kết nối mỗi ngày.", "watch"],
  ["phone", "Điện thoại", "Smartphone đa dụng", "Thiết bị liên lạc, chụp ảnh và làm việc linh hoạt.", "smartphone"],
  ["tablet", "Máy tính bảng", "Màn hình lớn linh hoạt", "Học tập, giải trí và sáng tạo trong một thiết bị.", "tablet"],
  ["ereader", "Máy đọc sách", "Thư viện trong tay", "Màn hình dịu mắt dành cho người yêu đọc sách.", "book"],
  ["gaming", "Gaming Handheld", "Chơi game mọi nơi", "Máy chơi game cầm tay mạnh mẽ và tiện lợi.", "gamepad"],
  ["accessory", "Phụ kiện", "Hoàn thiện trải nghiệm", "Tai nghe, sạc, cáp và phụ kiện công nghệ hữu ích.", "cable"],
  ["audio", "Loa & Âm thanh", "Âm thanh sống động", "Loa, tai nghe và thiết bị âm thanh cho mọi không gian.", "headphones"],
  ["other", "Thiết bị khác", "Khám phá thêm", "Gadget và thiết bị công nghệ đáng chú ý khác.", "cpu"],
].map(([slug, name, shortDescription, description, icon], index) => ({
  id: `cat-${index + 1}`,
  slug,
  name,
  shortDescription,
  description,
  image: `/images/categories/${slug}.webp`,
  icon,
  seoTitle: `${name} giá tốt`,
  seoDescription: `Khám phá ${name.toLowerCase()} được SMARTER TECH chọn lọc.`,
  featured: true,
}));

type ProductSeed = [string, string, string, number | null, number | null, Product["condition"], Product["status"], string];

const productSeeds: ProductSeed[] = [
  ["apple-watch-series-9", "Apple Watch Series 9 GPS 45mm", "smartwatch", 7490000, 8990000, "like-new", "available", "Apple"],
  ["garmin-venu-3", "Garmin Venu 3", "smartwatch", 9990000, 10990000, "new", "available", "Garmin"],
  ["galaxy-watch-6", "Galaxy Watch 6 Classic", "smartwatch", 6290000, 7490000, "new", "available", "Samsung"],
  ["iphone-15-pro-max", "iPhone 15 Pro Max 256GB", "phone", 28990000, 31490000, "like-new", "available", "Apple"],
  ["galaxy-s24-ultra", "Samsung Galaxy S24 Ultra 5G", "phone", 25990000, 28990000, "new", "available", "Samsung"],
  ["pixel-8-pro", "Google Pixel 8 Pro", "phone", null, null, "like-new", "contact", "Google"],
  ["ipad-air-m2", "iPad Air M2 11 inch", "tablet", 15990000, 17490000, "new", "available", "Apple"],
  ["galaxy-tab-s9", "Galaxy Tab S9 Wi-Fi", "tablet", 13990000, 15990000, "like-new", "available", "Samsung"],
  ["xiaomi-pad-6", "Xiaomi Pad 6", "tablet", 6990000, 7990000, "new", "available", "Xiaomi"],
  ["kindle-paperwhite-11", "Kindle Paperwhite Gen 11", "ereader", 4290000, 4990000, "like-new", "available", "Amazon"],
  ["boox-palma", "BOOX Palma", "ereader", 6490000, null, "new", "available", "BOOX"],
  ["kobo-libra-2", "Kobo Libra 2", "ereader", null, null, "used", "coming-soon", "Kobo"],
  ["nintendo-switch-oled", "Nintendo Switch OLED", "gaming", 6490000, 6990000, "like-new", "available", "Nintendo"],
  ["steam-deck-oled", "Steam Deck OLED 512GB", "gaming", 15990000, null, "new", "coming-soon", "Valve"],
  ["asus-rog-ally", "ASUS ROG Ally Z1 Extreme", "gaming", 13990000, 15990000, "used", "available", "ASUS"],
  ["airpods-pro-2", "AirPods Pro 2 USB-C", "accessory", 5490000, 5990000, "new", "available", "Apple"],
  ["anker-gan-67w", "Anker GaNPrime 67W", "accessory", 1190000, 1490000, "new", "available", "Anker"],
  ["magsafe-battery", "Pin dự phòng MagSafe 10000mAh", "accessory", 890000, 1090000, "new", "out-of-stock", "Baseus"],
  ["sony-wh-1000xm5", "Sony WH-1000XM5", "audio", 6990000, 8490000, "like-new", "available", "Sony"],
  ["jbl-charge-5", "JBL Charge 5", "audio", 3290000, 3990000, "new", "available", "JBL"],
  ["marshall-acton-3", "Marshall Acton III", "audio", 6490000, 7490000, "new", "available", "Marshall"],
  ["insta360-go-3s", "Insta360 GO 3S", "other", 10990000, null, "new", "contact", "Insta360"],
  ["dji-mini-4-pro", "DJI Mini 4 Pro", "other", 18990000, 20990000, "like-new", "available", "DJI"],
  ["robot-vacuum-s10", "Robot Vacuum S10", "other", 4990000, 6490000, "used", "available", "Xiaomi"],
];

export const products: Product[] = productSeeds.map((seed, index) => {
  const [slug, name, categoryId, price, originalPrice, condition, status, brand] = seed;
  const discountPercent = price && originalPrice ? Math.round((1 - price / originalPrice) * 100) : undefined;
  return {
    id: `product-${index + 1}`,
    slug,
    name,
    shortName: name,
    shortDescription: "Thiết bị công nghệ được chọn lọc cho nhu cầu sử dụng thực tế.",
    description: `${name} là sản phẩm demo giúp khách hàng hình dung trải nghiệm catalog của SMARTER TECH. Giá và tình trạng chỉ mang tính minh họa.`,
    categoryId,
    brand,
    condition,
    status,
    price,
    originalPrice,
    currency: "VND",
    discountPercent,
    featured: index < 6,
    isNew: index % 4 === 1,
    isHot: index % 7 === 0,
    images: [`/images/products/${slug}.webp`],
    thumbnail: `/images/products/${slug}.webp`,
    tags: [brand, categoryId, condition],
    specifications: [
      { label: "Thương hiệu", value: brand },
      { label: "Tình trạng", value: condition },
      { label: "Mã demo", value: `ST-${String(index + 1).padStart(3, "0")}` },
    ],
    highlights: ["Thông tin rõ ràng", "Tư vấn theo nhu cầu", "Hỗ trợ trực tiếp"],
    warranty: "Chính sách cụ thể được xác nhận khi tư vấn",
    relatedChannelId: categoryId === "smartwatch" ? "vu-tru-dong-ho" : categoryId === "other" ? "tap-hoa-cong-nghe" : "toi-tech",
  };
});

export const channels: Channel[] = [
  { id: "vu-tru-dong-ho", name: "Vũ Trụ Đồng Hồ", handle: "@vutrudongho", description: "Chuyên sâu về smartwatch, smartband và tư vấn lựa chọn theo nhu cầu.", logo: "/images/channels/vu-tru-dong-ho.webp", youtubeUrl: "YOUTUBE_VU_TRU_DONG_HO_URL", accentColor: "#111827", tags: ["Smartwatch", "Smartband", "Garmin"] },
  { id: "toi-tech", name: "Tới Tech", handle: "@toitech", description: "Thiết bị công nghệ thú vị qua góc nhìn gần gũi và trải nghiệm thực tế.", logo: "/images/channels/toi-tech.webp", youtubeUrl: "YOUTUBE_TOI_TECH_URL", accentColor: "#0b5cff", tags: ["Tablet", "Smartphone", "Gadget"] },
  { id: "tap-hoa-cong-nghe", name: "Tạp Hóa Công Nghệ", handle: "@taphoacongnghe", description: "Trải nghiệm nhanh hàng lướt, phụ kiện và sản phẩm công nghệ giá hợp lý.", logo: "/images/channels/tap-hoa.webp", youtubeUrl: "YOUTUBE_TAP_HOA_CONG_NGHE_URL", accentColor: "#ff0000", tags: ["Hàng lướt", "Phụ kiện", "Thiết bị"] },
];

export const deals: Deal[] = [
  { id: "deal-1", title: "Phụ kiện chọn lọc", description: "Gợi ý phụ kiện hữu ích cho thiết bị của bạn.", discountText: "Giảm đến 30%", image: "", href: "/products?category=accessory", active: true },
  { id: "deal-2", title: "Hàng lướt giá tốt", description: "Sản phẩm đã được kiểm tra trước khi giới thiệu.", discountText: "Tiết kiệm hơn", image: "", href: "/products?condition=like-new", active: true },
  { id: "deal-3", title: "Âm thanh cuối tuần", description: "Tai nghe và loa cho góc giải trí trọn vẹn.", discountText: "Giảm đến 20%", image: "", href: "/categories/audio", active: true },
];

export const faqs = [
  ["SMARTER TECH có bán hàng trực tuyến không?", "Hiện website là catalog. Bạn có thể liên hệ để được xác nhận giá và cách nhận sản phẩm."],
  ["Giá trên website có phải giá cuối cùng?", "Giá demo chỉ để trình diễn. Giá thực tế sẽ được xác nhận khi tư vấn."],
  ["Sản phẩm có được kiểm tra trước không?", "Thông tin kiểm tra và tình trạng cụ thể sẽ được tư vấn rõ cho từng sản phẩm."],
  ["Có hỗ trợ giao hàng toàn quốc không?", "Phương thức giao nhận được trao đổi và thống nhất trực tiếp với khách hàng."],
  ["Tôi có thể nhờ tư vấn chọn sản phẩm không?", "Có. Hãy gửi nhu cầu và ngân sách qua form liên hệ để nhận gợi ý phù hợp."],
  ["SMARTER TECH có liên quan gì đến ba kênh YouTube?", "Website kết nối hệ sinh thái nội dung công nghệ của Vũ Trụ Đồng Hồ, Tới Tech và Tạp Hóa Công Nghệ."],
];
