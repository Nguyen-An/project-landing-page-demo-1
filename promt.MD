Bạn là một Senior Frontend Engineer, Next.js Architect và UI/UX Engineer.

Hãy trực tiếp xây dựng source code hoàn chỉnh cho một website catalog sản phẩm công nghệ mang tên “SMARTER TECH”.

Website vừa giới thiệu sản phẩm công nghệ, giá bán và thông tin liên quan, vừa giới thiệu hệ sinh thái gồm ba kênh YouTube:

1. Vũ Trụ Đồng Hồ
2. Tới Tech
3. Tạp Hóa Công Nghệ

Không chỉ mô tả cách triển khai. Hãy tạo đầy đủ source code, dữ liệu demo, component, responsive, SEO, validation, README và kiểm tra build.

==================================================
1. BỐI CẢNH VÀ MỤC TIÊU
==================================================

SMARTER TECH là website giới thiệu các sản phẩm công nghệ như:

- Smartwatch
- Điện thoại
- Máy tính bảng
- Máy đọc sách
- Gaming Handheld
- Tai nghe
- Loa và thiết bị âm thanh
- Phụ kiện
- Hàng lướt hoặc sản phẩm đã qua sử dụng
- Một số thiết bị công nghệ khác

Mục tiêu chính:

- Giới thiệu sản phẩm, hình ảnh, giá bán và thông số.
- Giúp khách hàng tìm sản phẩm theo danh mục và nhu cầu.
- Cho phép khách hàng liên hệ để hỏi mua sản phẩm.
- Xây dựng uy tín thông qua ba kênh YouTube công nghệ.
- Điều hướng người dùng đến các kênh YouTube.
- Chuẩn bị nền tảng SEO để phát triển lâu dài.
- Có kiến trúc dễ thay dữ liệu tĩnh bằng CMS hoặc API trong tương lai.

Đây là website catalog/showcase, chưa phải hệ thống thương mại điện tử hoàn chỉnh.

Không triển khai trong phiên bản này:

- Đăng nhập và đăng ký tài khoản.
- Giỏ hàng.
- Thanh toán trực tuyến.
- Quản lý đơn hàng.
- Quản lý tồn kho thật.
- Voucher backend.
- Đồng bộ dữ liệu YouTube API.
- Đồng bộ giá tự động.
- Admin dashboard.
- Backend hoặc database.

CTA mua hàng chính:

“Liên hệ mua sản phẩm”

CTA này mở Zalo, Facebook, hotline hoặc form liên hệ tùy cấu hình.

==================================================
2. CÔNG NGHỆ
==================================================

Sử dụng:

- Next.js phiên bản stable mới nhất.
- App Router.
- TypeScript strict mode.
- Tailwind CSS.
- next/font.
- next/image.
- Lucide React cho icon.
- React Hook Form.
- Zod.
- ESLint.
- Prettier.

Ưu tiên Server Components.

Chỉ sử dụng Client Components cho:

- Mobile navigation.
- Product filters.
- Product search phía client trong bản demo.
- Image gallery.
- Accordion FAQ.
- Form.
- Toast hoặc dialog.
- Các interaction thực sự cần JavaScript.

Không sử dụng thư viện UI nặng nếu chưa cần thiết.

Dự án phải chạy được bằng:

npm install
npm run dev
npm run lint
npm run build
npm run start

==================================================
3. ĐỊNH HƯỚNG THIẾT KẾ
==================================================

Phong cách:

- Công nghệ hiện đại.
- Cao cấp nhưng gần gũi.
- Sạch sẽ và chuyên nghiệp.
- Tập trung vào sản phẩm.
- Không sao chép giao diện của các sàn thương mại điện tử lớn.
- Không tạo cảm giác website quá dày đặc thông tin.
- Có nhiều khoảng trắng.
- Visual hierarchy rõ ràng.

Màu sắc đề xuất:

- Primary blue: #0B5CFF
- Primary hover: #0047D6
- Navy background: #071426
- Dark section: #09182D
- YouTube red: #FF0000
- Main text: #111827
- Secondary text: #667085
- Page background: #F7F9FC
- Card background: #FFFFFF
- Border: #E5E7EB
- Success: #16A34A
- Sale: #EF4444

Layout:

- Maximum container width: 1200px hoặc 1280px.
- Card radius: 16px đến 20px.
- Button radius: 10px đến 12px.
- Shadow nhẹ.
- Header sticky.
- Section spacing rộng và rõ ràng.

Typography:

- Be Vietnam Pro hoặc font tiếng Việt hiện đại tương đương.
- Heading đậm.
- Nội dung thân thiện và dễ đọc.
- Không dùng font trang trí khó đọc.

Animation:

- Hover card nâng nhẹ.
- Ảnh sản phẩm zoom rất nhẹ.
- Button transition khoảng 150–250ms.
- Không dùng animation liên tục.
- Không dùng parallax nặng.
- Tôn trọng prefers-reduced-motion.

==================================================
4. CẤU TRÚC ROUTE
==================================================

Tạo đầy đủ các route:

- /
- /products
- /products/[slug]
- /categories
- /categories/[slug]
- /deals
- /about
- /contact
- /privacy
- /terms

Header desktop hiển thị:

- Trang chủ
- Sản phẩm
- Danh mục
- Ưu đãi
- Về chúng tôi
- Liên hệ

CTA bên phải:

“Xem kênh YouTube”

Có thể thêm icon tìm kiếm nhưng không thêm icon giỏ hàng vì phiên bản này không có chức năng mua hàng trực tuyến.

==================================================
5. KIẾN TRÚC DỮ LIỆU
==================================================

Không hard-code dữ liệu sản phẩm trực tiếp trong component.

Tạo các file:

src/data/site.ts
src/data/products.ts
src/data/categories.ts
src/data/channels.ts
src/data/deals.ts
src/data/faqs.ts

Tạo type rõ ràng.

Product:

type ProductCondition = "new" | "like-new" | "used";

type ProductStatus =
  | "available"
  | "contact"
  | "coming-soon"
  | "out-of-stock";

type ProductSpecification = {
  label: string;
  value: string;
};

type Product = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  brand: string;
  condition: ProductCondition;
  status: ProductStatus;
  price: number | null;
  originalPrice?: number | null;
  currency: "VND";
  discountPercent?: number;
  featured: boolean;
  isNew?: boolean;
  isHot?: boolean;
  images: string[];
  thumbnail: string;
  tags: string[];
  specifications: ProductSpecification[];
  highlights: string[];
  warranty?: string;
  accessories?: string[];
  contactUrl?: string;
  relatedChannelId?: string;
  relatedPlaylistUrl?: string;
};

Category:

type Category = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  icon: string;
  seoTitle: string;
  seoDescription: string;
  featured: boolean;
};

Channel:

type Channel = {
  id: string;
  name: string;
  handle: string;
  description: string;
  logo: string;
  youtubeUrl: string;
  accentColor: string;
  tags: string[];
};

Deal:

type Deal = {
  id: string;
  title: string;
  description: string;
  discountText: string;
  image: string;
  href: string;
  active: boolean;
};

SiteConfig:

type SiteConfig = {
  name: string;
  description: string;
  siteUrl: string;
  phone: string;
  email: string;
  address: string;
  zaloUrl: string;
  facebookUrl: string;
  youtubeHubUrl: string;
  socialLinks: {
    youtube?: string;
    facebook?: string;
    zalo?: string;
    tiktok?: string;
    instagram?: string;
  };
};

Tất cả dữ liệu phải được quản lý tập trung trong các file config.

==================================================
6. DỮ LIỆU DEMO
==================================================

Tạo ít nhất:

- 8 danh mục.
- 24 sản phẩm demo.
- 6 sản phẩm nổi bật.
- 6 sản phẩm ưu đãi.
- 3 kênh YouTube.
- 6 câu hỏi thường gặp.

Danh mục:

1. Smartwatch
2. Điện thoại
3. Máy tính bảng
4. Máy đọc sách
5. Gaming Handheld
6. Phụ kiện
7. Loa và âm thanh
8. Thiết bị khác

Dữ liệu sản phẩm phải đa dạng:

- Sản phẩm mới.
- Hàng like-new.
- Hàng đã qua sử dụng.
- Sản phẩm có giảm giá.
- Sản phẩm cần liên hệ giá.
- Sản phẩm sắp về.
- Sản phẩm hết hàng.

Có thể dùng tên sản phẩm demo thực tế hoặc tên trung tính.

Không khẳng định dữ liệu demo là dữ liệu bán hàng thật.

Tạo một thuộc tính hoặc comment rõ ràng:

DEMO_DATA = true

Số liệu, giá và tồn kho trong bản demo phải dễ thay thế.

==================================================
7. QUY TẮC HIỂN THỊ GIÁ
==================================================

Tạo utility formatCurrencyVND.

Quy tắc:

- Có price: hiển thị giá hiện tại.
- Có originalPrice lớn hơn price: hiển thị giá gạch ngang.
- price bằng null: hiển thị “Liên hệ”.
- Status “coming-soon”: hiển thị “Sắp về”.
- Status “out-of-stock”: hiển thị “Tạm hết hàng”.
- Condition “new”: hiển thị “Mới”.
- Condition “like-new”: hiển thị “Hàng lướt”.
- Condition “used”: hiển thị “Đã qua sử dụng”.

Không hiển thị nút “Mua ngay”.

CTA tùy trạng thái:

- Available: “Liên hệ mua sản phẩm”
- Contact: “Liên hệ báo giá”
- Coming soon: “Đăng ký nhận thông tin”
- Out of stock: “Xem sản phẩm tương tự”

==================================================
8. HEADER VÀ MOBILE NAVIGATION
==================================================

Desktop header:

- Sticky ở trên.
- Logo bên trái.
- Navigation ở giữa.
- Search icon.
- CTA “Xem kênh YouTube”.
- Active route state.
- Border hoặc shadow nhẹ khi scroll.

Không hiển thị cart hoặc checkout icon.

Mobile header:

- Logo bên trái.
- Hamburger bên phải.
- Mở drawer hoặc full-screen menu.
- Menu gồm các route chính.
- CTA xem YouTube.
- CTA liên hệ mua hàng.
- Social links.
- Nút đóng.

Mobile menu phải:

- Có overlay.
- Khóa scroll body.
- Đóng bằng nút X.
- Đóng bằng phím Escape.
- Đóng khi click overlay.
- Có focus management cơ bản.
- Có aria-expanded và aria-controls.

==================================================
9. TRANG CHỦ
==================================================

Route: /

Các section theo thứ tự:

9.1. Hero

Nền navy hoặc dark gradient.

Headline:

“Công nghệ tốt hơn
– Giá trị hơn”

Mô tả:

“Khám phá các sản phẩm công nghệ chính hãng, hàng lướt chất lượng và phụ kiện tiện ích với mức giá hợp lý.”

CTA chính:

“Khám phá sản phẩm”

CTA phụ:

“Xem ưu đãi”

Bên phải:

- Collage các sản phẩm công nghệ.
- Smartwatch.
- Điện thoại.
- Máy đọc sách.
- Gaming handheld.
- Tai nghe.
- Máy tính bảng.

Không đặt quá nhiều text lên hình.

9.2. Trust bar

Hiển thị bốn lợi ích:

- Sản phẩm được kiểm tra
- Giá cả minh bạch
- Hỗ trợ tận tâm
- Giao hàng toàn quốc

Không sử dụng các cam kết như “100% chính hãng” nếu chưa có dữ liệu pháp lý xác nhận.

Có thể dùng nội dung an toàn:

- Kiểm tra kỹ trước khi giới thiệu
- Thông tin sản phẩm rõ ràng
- Hỗ trợ tư vấn trực tiếp
- Giao hàng theo thỏa thuận

9.3. Danh mục sản phẩm

Hiển thị 8 category card.

Mỗi card gồm:

- Hình sản phẩm.
- Icon.
- Tên danh mục.
- Mô tả ngắn.
- Link tới /categories/[slug].

Desktop:

- 8 card trên một hoặc hai hàng.

Mobile:

- Grid hai cột hoặc danh sách compact.

9.4. Sản phẩm nổi bật

Hiển thị tối đa 6 product card.

Mỗi card gồm:

- Ảnh.
- Badge mới, hot hoặc giảm giá.
- Tên sản phẩm.
- Tình trạng.
- Giá.
- Giá cũ nếu có.
- Một hoặc hai thông tin ngắn.
- CTA “Xem chi tiết”.

Không hiển thị quá nhiều thông số trên card.

CTA “Xem tất cả sản phẩm” dẫn tới /products.

9.5. Lý do lựa chọn

Hiển thị bốn giá trị:

- Sản phẩm được chọn lọc
- Giá bán rõ ràng
- Hỗ trợ tư vấn
- Nội dung trải nghiệm thực tế

9.6. Banner hàng công nghệ giá tốt

Tiêu đề:

“Khám phá sản phẩm công nghệ giá tốt”

Mô tả ngắn về hàng lướt và sản phẩm đã qua sử dụng.

CTA:

“Xem sản phẩm giá tốt”

Dẫn tới:

/products?condition=like-new

9.7. Hệ sinh thái YouTube

Đặt ở phía dưới, sau phần sản phẩm và giá trị thương hiệu.

Tiêu đề:

“Khám phá hệ sinh thái YouTube”

Mô tả:

“Nội dung công nghệ thực tế, dễ hiểu và hữu ích trước khi bạn lựa chọn sản phẩm.”

Hiển thị đúng 3 channel card.

Mỗi card gồm:

- Logo.
- Tên kênh.
- Handle.
- Mô tả 2–3 dòng.
- Một CTA màu đỏ:
  “Xem kênh trên YouTube”

Không hiển thị:

- Danh sách video.
- Thumbnail từng video.
- Lượt xem video.
- Ngày đăng.
- Nút phát video.
- YouTube iframe.

9.8. Newsletter

Tiêu đề:

“Nhận thông tin sản phẩm mới”

Các field:

- Email

CTA:

“Đăng ký”

Trong demo chỉ validate và hiển thị toast thành công.

9.9. Footer

Gồm:

- Logo.
- Mô tả ngắn.
- Danh mục.
- Liên kết nhanh.
- Chính sách.
- Hotline.
- Email.
- Địa chỉ.
- Social links.
- QR placeholder.
- Copyright.

==================================================
10. TRANG DANH SÁCH SẢN PHẨM
==================================================

Route: /products

Các thành phần:

10.1. Compact hero

Tiêu đề:

“Sản phẩm công nghệ”

Mô tả ngắn.

Ảnh collage sản phẩm bên phải.

10.2. Search

Input:

“Tìm sản phẩm bạn cần...”

Tìm theo:

- Tên.
- Thương hiệu.
- Tag.
- Danh mục.

10.3. Bộ lọc desktop

Sidebar gồm:

- Danh mục.
- Khoảng giá.
- Thương hiệu.
- Tình trạng sản phẩm.
- Trạng thái.
- Có ưu đãi.
- Sản phẩm nổi bật.

Khoảng giá:

- Dưới 2 triệu.
- 2–5 triệu.
- 5–10 triệu.
- 10–20 triệu.
- Trên 20 triệu.

Tình trạng:

- Mới.
- Hàng lướt.
- Đã qua sử dụng.

Trạng thái:

- Còn hàng.
- Liên hệ.
- Sắp về.
- Tạm hết hàng.

Có nút:

“Xóa bộ lọc”

10.4. Bộ lọc mobile

Không hiển thị sidebar cố định.

Có nút “Bộ lọc”.

Khi click mở bottom sheet hoặc drawer.

Hiển thị số lượng filter đang active.

10.5. Sorting

Các lựa chọn:

- Mới nhất.
- Giá tăng dần.
- Giá giảm dần.
- Sản phẩm nổi bật.
- Giảm giá nhiều nhất.

10.6. Product grid

Desktop: 3 hoặc 4 cột.

Tablet: 2 hoặc 3 cột.

Mobile: 2 cột nếu đủ không gian, nếu không dùng 1 cột compact.

Có:

- Empty state.
- Không tìm thấy sản phẩm.
- Nút xóa bộ lọc.
- Pagination hoặc “Xem thêm”.

Với 24 sản phẩm demo có thể sử dụng pagination phía client.

Không cần API.

==================================================
11. TRANG CHI TIẾT SẢN PHẨM
==================================================

Route:

/products/[slug]

Dùng dynamic route.

Tạo static params từ dữ liệu sản phẩm.

Nếu slug không tồn tại thì gọi notFound().

Các section:

11.1. Breadcrumb

Trang chủ / Sản phẩm / Danh mục / Tên sản phẩm

11.2. Product summary

Bên trái:

- Main image.
- Thumbnail gallery.
- Có keyboard navigation.
- Có alt text.
- Có aspect ratio cố định.

Bên phải:

- Tên sản phẩm.
- Badge tình trạng.
- Brand.
- Giá hiện tại.
- Giá cũ.
- Discount.
- Mô tả ngắn.
- Highlights.
- Bảo hành.
- Phụ kiện đi kèm.
- Tình trạng hàng.

CTA chính:

“Liên hệ mua sản phẩm”

CTA phụ:

“Nhắn Zalo”

Không có Add to cart.

Không có checkout.

11.3. Thông số kỹ thuật

Hiển thị dưới dạng bảng semantic.

11.4. Mô tả chi tiết

Nội dung có heading rõ ràng.

11.5. Chính sách liên quan

- Kiểm tra tình trạng.
- Bảo hành.
- Giao hàng.
- Đổi trả.

Dữ liệu chỉ là demo và phải có thể chỉnh trong config.

11.6. Nội dung YouTube liên quan

Chỉ hiển thị một compact card:

- Logo kênh liên quan.
- Mô tả.
- CTA “Xem nội dung liên quan trên YouTube”.

Không nhúng video.

11.7. Sản phẩm tương tự

Hiển thị tối đa 4 sản phẩm cùng danh mục.

==================================================
12. TRANG DANH MỤC
==================================================

Route:

/categories

Hiển thị:

- Hero.
- 8 category card.
- Nhóm “Chọn theo nhu cầu”.
- Sản phẩm nổi bật.
- Hệ sinh thái YouTube phía cuối.

Các nhu cầu demo:

- Công nghệ giá tốt.
- Hàng lướt.
- Quà tặng công nghệ.
- Phụ kiện bán chạy.
- Thiết bị làm việc.
- Thiết bị giải trí.

==================================================
13. TRANG CHI TIẾT DANH MỤC
==================================================

Route:

/categories/[slug]

Tạo static params từ dữ liệu category.

Mỗi trang gồm:

- Breadcrumb.
- H1 tên danh mục.
- Mô tả danh mục.
- Ảnh đại diện.
- Product grid thuộc danh mục.
- Filters phù hợp.
- FAQ danh mục nếu có.
- CTA YouTube hoặc playlist liên quan.

Trang category phải có nội dung text riêng để phục vụ SEO trong tương lai.

Không chỉ hiển thị một grid sản phẩm trống nội dung.

==================================================
14. TRANG ƯU ĐÃI
==================================================

Route:

/deals

Các section:

- Hero “Săn ưu đãi công nghệ”.
- Banner ưu đãi.
- Deal category.
- Sản phẩm đang giảm giá.
- Hàng lướt giá tốt.
- Combo phụ kiện.
- Trust bar.
- Ba channel YouTube phía dưới.

Countdown chỉ là UI demo.

Không tạo countdown giả chạy về một thời điểm không xác định.

Có thể cấu hình:

dealEndAt: string | null

Nếu dealEndAt bằng null thì không hiển thị countdown.

==================================================
15. TRANG VỀ CHÚNG TÔI
==================================================

Route:

/about

Các section:

- Hero thương hiệu.
- SMARTER TECH là gì.
- Chúng tôi làm gì.
- Giá trị theo đuổi.
- Quy trình từ trải nghiệm đến giới thiệu sản phẩm.
- Hệ thống ba kênh YouTube.
- CTA khám phá sản phẩm.
- CTA xem YouTube.

Nội dung phải làm rõ:

SMARTER TECH không chỉ giới thiệu sản phẩm mà còn cung cấp nội dung trải nghiệm và tư vấn thông qua ba kênh YouTube.

==================================================
16. TRANG LIÊN HỆ
==================================================

Route:

/contact

Các section:

- Hero.
- Hotline.
- Zalo.
- Facebook.
- Email.
- YouTube.
- Contact form.
- Thông tin hoạt động.
- Map placeholder.
- FAQ.
- Ba channel card ở cuối.

Form gồm:

- Họ tên.
- Số điện thoại.
- Email.
- Nhu cầu.
- Sản phẩm quan tâm.
- Nội dung.

Nhu cầu:

- Hỏi mua sản phẩm.
- Hỏi thông tin sản phẩm.
- Tư vấn lựa chọn.
- Bảo hành hoặc hỗ trợ.
- Hợp tác.
- Khác.

Trong demo:

- Validate bằng Zod.
- Submit giả lập 500–800ms.
- Hiển thị success state.
- Không gửi dữ liệu ra dịch vụ ngoài.
- Tách hàm submit khỏi UI để dễ kết nối backend sau này.

==================================================
17. THÔNG TIN BA KÊNH YOUTUBE
==================================================

17.1. Vũ Trụ Đồng Hồ

Mô tả:

“Kênh chuyên sâu về smartwatch và smartband, từ đánh giá sản phẩm, hướng dẫn sử dụng đến tư vấn lựa chọn theo nhu cầu và ngân sách.”

Tags:

- Smartwatch
- Smartband
- Garmin
- Apple Watch
- Hướng dẫn sử dụng

CTA:

“Xem Vũ Trụ Đồng Hồ trên YouTube”

17.2. Tới Tech

Mô tả:

“Kênh chia sẻ những thiết bị công nghệ thú vị theo cách dễ hiểu, gần gũi và tập trung vào trải nghiệm thực tế.”

Tags:

- Máy đọc sách
- Gaming Handheld
- Tablet
- Smartphone
- Gadget

CTA:

“Xem Tới Tech trên YouTube”

17.3. Tạp Hóa Công Nghệ

Mô tả:

“Kênh trải nghiệm nhanh các thiết bị công nghệ, hàng lướt và sản phẩm đã qua sử dụng với mức giá hợp lý.”

Tags:

- Hàng lướt
- Điện thoại
- Tablet
- Smartwatch
- Phụ kiện

CTA:

“Xem Tạp Hóa Công Nghệ trên YouTube”

Không tự đoán URL thật.

Sử dụng placeholder:

YOUTUBE_VU_TRU_DONG_HO_URL
YOUTUBE_TOI_TECH_URL
YOUTUBE_TAP_HOA_CONG_NGHE_URL

==================================================
18. RESPONSIVE
==================================================

Mobile: dưới 640px.

Tablet: từ 640px.

Desktop: từ 1024px.

Large desktop: từ 1280px.

Mobile yêu cầu:

- Không có horizontal overflow.
- Header gọn.
- Hero một cột hoặc ảnh nằm dưới text.
- Category grid hai cột.
- Product card dễ đọc.
- Giá không bị xuống dòng bất hợp lý.
- Filter mở dạng bottom sheet.
- Product gallery thân thiện với thao tác chạm.
- CTA liên hệ đủ lớn.
- Form một cột.
- Footer có thể chia nhiều section hoặc accordion.
- YouTube card xếp dọc.
- Touch target tối thiểu hợp lý.
- Không để chữ quá nhỏ.

Tablet:

- Product grid 2–3 cột.
- Hero hai cột nếu đủ chiều rộng.
- Sidebar filter có thể chuyển thành drawer tùy viewport.

Desktop:

- Product listing có sidebar.
- Product grid 3–4 cột.
- Product detail hai cột.
- Header đầy đủ navigation.

==================================================
19. SEO
==================================================

Chuẩn bị SEO ngay từ phiên bản đầu.

Sử dụng:

- Static metadata.
- generateMetadata cho product và category.
- Canonical URL.
- Open Graph.
- Twitter card.
- Sitemap.
- Robots.
- App icons.
- JSON-LD.
- Semantic HTML.

Biến môi trường:

NEXT_PUBLIC_SITE_URL=http://localhost:3000

Tạo:

- app/robots.ts
- app/sitemap.ts
- app/favicon.ico hoặc app/icon
- app/apple-icon
- app/opengraph-image
- app/twitter-image

Metadata title template:

“%s | SMARTER TECH”

Metadata riêng cho:

- Trang chủ.
- Sản phẩm.
- Mỗi sản phẩm.
- Danh mục.
- Mỗi trang danh mục.
- Ưu đãi.
- Về chúng tôi.
- Liên hệ.

JSON-LD:

- Organization.
- WebSite.
- BreadcrumbList.
- Product cho product detail.
- ItemList cho product listing hoặc category.
- FAQPage khi FAQ thực sự hiển thị.

Quan trọng:

Dữ liệu demo không được khai báo như sản phẩm thật trên production.

Tạo flag:

NEXT_PUBLIC_DEMO_MODE=true

Khi demo mode là true:

- Không xuất Product JSON-LD với Offer giả.
- Hoặc đánh dấu rõ dữ liệu chỉ dùng để trình diễn.
- Không để các trang demo được index trên domain staging.

robots.ts:

- Production: cho phép index.
- Preview/staging/demo: noindex và disallow.

Product JSON-LD khi production cần có:

- name.
- image.
- description.
- sku.
- brand.
- condition.
- price.
- priceCurrency.
- availability.
- url.

Không thêm rating hoặc review giả.

HTML semantic:

- header
- nav
- main
- section
- article
- aside
- footer
- table cho thông số

Mỗi trang chỉ có một h1.

Heading đúng thứ tự.

Không dùng heading chỉ để tạo style.

==================================================
20. PERFORMANCE
==================================================

- Dùng next/image.
- Đặt width và height hoặc aspect-ratio cho ảnh.
- Hero image dùng priority khi cần.
- Ảnh dưới fold lazy-load.
- Sử dụng sizes chính xác.
- Không tải ảnh full-size cho card nhỏ.
- Không hotlink ảnh không ổn định.
- Ưu tiên asset trong public/images.
- Không nhúng iframe YouTube khi tải trang.
- Không tải YouTube API.
- Không autoplay video.
- Hạn chế Client Components.
- Không dùng thư viện carousel nặng nếu CSS scroll snap đủ dùng.
- Tránh layout shift.
- Font được tối ưu bằng next/font.
- Không thêm package không cần thiết.

Mục tiêu Lighthouse production:

- Performance từ 90.
- Accessibility từ 90.
- Best Practices từ 90.
- SEO từ 90.

Không dùng thủ thuật làm giả Lighthouse.

==================================================
21. ACCESSIBILITY
==================================================

- Ảnh có alt phù hợp.
- Ảnh trang trí dùng alt="".
- Form có label thật.
- Không dùng placeholder thay label.
- Error liên kết với aria-describedby.
- Có focus-visible state.
- Màu đủ tương phản.
- Button icon có aria-label.
- Menu mobile điều khiển bằng keyboard.
- Filter drawer có focus management.
- Dialog có role và aria-modal.
- Product gallery dùng được bằng keyboard.
- Không chỉ dùng màu để biểu thị trạng thái.
- Giá cũ phải có text hoặc semantic phù hợp.
- Link ngoài có accessible name rõ ràng.

==================================================
22. LINK NGOÀI
==================================================

YouTube, Facebook và Zalo:

- Dùng thẻ anchor.
- target="_blank".
- rel="noopener noreferrer".
- aria-label rõ ràng.
- Có external-link icon khi phù hợp.

Không dùng window.open nếu anchor xử lý được.

Link liên hệ sản phẩm cần chứa tên sản phẩm.

Ví dụ nội dung tin nhắn:

“Tôi muốn được tư vấn về sản phẩm: [Tên sản phẩm]”

Tạo utility để sinh contact URL.

==================================================
23. COMPONENTS GỢI Ý
==================================================

Tạo component tái sử dụng:

Layout:

- Header
- MobileNavigation
- Footer
- Container
- Breadcrumbs

UI:

- Button
- ExternalButton
- Badge
- Price
- EmptyState
- SectionHeading
- SearchInput
- FilterDrawer
- Pagination
- FAQAccordion

Product:

- ProductCard
- ProductGrid
- ProductGallery
- ProductSummary
- ProductSpecifications
- ProductFilters
- ProductSort
- RelatedProducts
- ProductStatusBadge
- ProductContactButton

Category:

- CategoryCard
- CategoryGrid

Marketing:

- Hero
- TrustBar
- ValueCard
- DealBanner
- NewsletterForm
- YouTubeChannelCard
- YouTubeEcosystemSection

Forms:

- ContactForm
- ProductInquiryForm

SEO:

- JsonLd
- OrganizationJsonLd
- BreadcrumbJsonLd
- ProductJsonLd

Không tạo component quá nhỏ chỉ để bọc một thẻ div.

==================================================
24. CẤU TRÚC THƯ MỤC
==================================================

Sử dụng cấu trúc tương đương:

src/
  app/
    layout.tsx
    page.tsx
    globals.css
    not-found.tsx

    products/
      page.tsx
      [slug]/
        page.tsx

    categories/
      page.tsx
      [slug]/
        page.tsx

    deals/
      page.tsx

    about/
      page.tsx

    contact/
      page.tsx

    privacy/
      page.tsx

    terms/
      page.tsx

    sitemap.ts
    robots.ts
    icon.tsx hoặc icon file
    opengraph-image.tsx

  components/
    layout/
    navigation/
    product/
    category/
    marketing/
    forms/
    seo/
    ui/

  data/
    site.ts
    products.ts
    categories.ts
    channels.ts
    deals.ts
    faqs.ts

  lib/
    currency.ts
    products.ts
    seo.ts
    contact.ts
    utils.ts
    validation.ts

  types/
    product.ts
    category.ts
    channel.ts
    site.ts

public/
  images/
    brand/
    products/
    categories/
    channels/
    marketing/
    placeholders/

==================================================
25. ASSET VÀ PLACEHOLDER
==================================================

Không phụ thuộc vào ảnh remote không ổn định.

Sử dụng:

- Asset do chủ dự án cung cấp.
- Ảnh trong public/images.
- SVG placeholder cục bộ khi chưa có ảnh thật.
- Gradient hoặc abstract background nếu thiếu hero image.

Không dùng ảnh có watermark.

Không lấy ngẫu nhiên ảnh từ website bên thứ ba.

Tạo file hướng dẫn:

public/images/README.md

Trong đó liệt kê:

- Kích thước ảnh hero đề xuất.
- Kích thước product thumbnail.
- Kích thước category image.
- Kích thước channel logo.
- Quy tắc đặt tên file.

==================================================
26. FORM VÀ TRẠNG THÁI
==================================================

Tất cả form phải có:

- Default.
- Focus.
- Validation error.
- Disabled.
- Loading.
- Success.
- Failure.

Trong demo:

- Submit giả lập bằng một function riêng.
- Không thực hiện request ngoài.
- Có delay 500–800ms.
- Hiển thị toast hoặc inline success message.
- Reset khi gửi thành công.

Không hard-code setTimeout trực tiếp trong component giao diện.

Tạo service:

src/lib/demo-submit.ts

Sau này có thể thay bằng:

- Server Action.
- Route Handler.
- CRM.
- Email provider.
- Backend API.

==================================================
27. TRẠNG THÁI UI PHẢI CÓ
==================================================

Product listing:

- Loading skeleton.
- Empty state.
- No search result.
- Filter active.
- Product available.
- Contact price.
- Coming soon.
- Out of stock.

Product detail:

- Valid product.
- Product not found.
- Missing image fallback.
- Price contact.
- Related products empty.

External contact:

- Link hợp lệ.
- Chưa cấu hình URL.
- Hiển thị thông báo phù hợp thay vì lỗi runtime.

==================================================
28. README
==================================================

Tạo README.md đầy đủ:

- Giới thiệu dự án.
- Phạm vi hiện tại.
- Những chức năng chưa triển khai.
- Công nghệ sử dụng.
- Cấu trúc thư mục.
- Cách cài đặt.
- Cách chạy local.
- Cách lint.
- Cách build.
- Cách thêm sản phẩm.
- Cách thêm danh mục.
- Cách thay giá.
- Cách thay ảnh.
- Cách thay thông tin liên hệ.
- Cách thay URL YouTube.
- Cách bật hoặc tắt demo mode.
- Cách cấu hình domain.
- Cách deploy.
- Cách thay dữ liệu tĩnh bằng API hoặc CMS.
- Cách kết nối form với backend.
- Lưu ý SEO khi chuyển sang production.

Tạo .env.example:

NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_DEMO_MODE=true
NEXT_PUBLIC_ZALO_URL=
NEXT_PUBLIC_FACEBOOK_URL=
NEXT_PUBLIC_YOUTUBE_HUB_URL=

==================================================
29. CODE QUALITY
==================================================

- Code hoàn chỉnh và chạy được.
- Không pseudo-code.
- Không import thiếu.
- Không sử dụng any không cần thiết.
- TypeScript strict.
- Không viết toàn bộ website trong một file.
- Không lặp lại dữ liệu trong component.
- Tách data, presentation và utility.
- Không tạo abstraction quá mức.
- Dùng naming rõ ràng.
- Có xử lý null và undefined.
- Không gây hydration error.
- Không có console error.
- Không có broken link nội bộ.
- Không có horizontal overflow.

==================================================
30. TIÊU CHÍ NGHIỆM THU
==================================================

Chỉ xem là hoàn thành khi:

1. Có đầy đủ route yêu cầu.
2. Header và footer thống nhất.
3. Responsive desktop, tablet và mobile.
4. Có ít nhất 24 sản phẩm demo.
5. Có ít nhất 8 danh mục.
6. Có product listing.
7. Có product detail theo slug.
8. Có category detail theo slug.
9. Search và filters hoạt động.
10. Sorting hoạt động.
11. Giá được format đúng VND.
12. Không có giỏ hàng.
13. Không có checkout.
14. CTA liên hệ hoạt động theo config.
15. Ba kênh YouTube xuất hiện ở cuối các trang quan trọng.
16. Không nhúng danh sách video.
17. Không tích hợp YouTube API.
18. Metadata riêng cho từng trang.
19. Sitemap và robots hoạt động.
20. Dynamic product/category được tạo static khi build.
21. Có canonical.
22. Có Open Graph.
23. Có JSON-LD phù hợp.
24. Demo mode không xuất dữ liệu Offer giả để index.
25. Form validation hoạt động.
26. Accessibility cơ bản đạt yêu cầu.
27. Không có TypeScript error.
28. npm run lint thành công.
29. npm run build thành công.
30. Có README và .env.example.

==================================================
31. THỨ TỰ THỰC HIỆN
==================================================

Hãy thực hiện theo thứ tự:

1. Khởi tạo cấu trúc dự án.
2. Tạo types.
3. Tạo dữ liệu demo.
4. Tạo utilities.
5. Tạo layout chung.
6. Tạo shared components.
7. Tạo trang chủ.
8. Tạo product listing.
9. Tạo product detail.
10. Tạo category pages.
11. Tạo deals.
12. Tạo about.
13. Tạo contact.
14. Tạo responsive.
15. Tạo metadata và JSON-LD.
16. Tạo sitemap và robots.
17. Tạo README.
18. Chạy type check.
19. Chạy lint.
20. Chạy build.
21. Sửa tất cả lỗi.
22. Báo cáo kết quả.

==================================================
32. CÁCH TRẢ KẾT QUẢ
==================================================

Sau khi triển khai, hãy trả về:

1. Tóm tắt kiến trúc.
2. Cấu trúc thư mục.
3. Các route đã tạo.
4. Các component quan trọng.
5. Các chức năng đã hoàn thành.
6. Kết quả lint.
7. Kết quả build.
8. Danh sách placeholder cần thay.
9. Hướng dẫn chạy dự án.
10. Những đề xuất hợp lý cho giai đoạn tiếp theo.

Không dừng lại ở việc đưa ra kế hoạch.

Hãy trực tiếp tạo source code hoàn chỉnh.