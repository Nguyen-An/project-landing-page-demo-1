# SMARTER TECH Demo

Website catalog công nghệ đa trang dành cho mục đích trình diễn với khách hàng. Dữ liệu, giá, tình trạng sản phẩm và thông tin liên hệ hiện đều là dữ liệu demo.

## Phạm vi

- Trang chủ, sản phẩm, chi tiết sản phẩm
- Danh mục và chi tiết danh mục
- Ưu đãi, giới thiệu, liên hệ
- Tìm kiếm, lọc, sắp xếp phía trình duyệt
- Form liên hệ mô phỏng, không gửi dữ liệu ra ngoài
- Metadata, canonical, sitemap, robots và JSON-LD Organization
- Không có tài khoản, giỏ hàng, thanh toán, backend hoặc YouTube API

## Chạy local

Yêu cầu Node.js 22.13 trở lên.

```bash
npm install
npm run dev
```

Mở `http://localhost:3000`.

```bash
npm run lint
npm run build
npm run start
```

Các script mặc định dùng Next.js và tương thích với Vercel. Khi cần build theo định dạng Sites/Cloudflare, dùng:

```bash
npm run dev:sites
npm run build:sites
npm run start:sites
```

## Cấu trúc chính

- `app/`: route, metadata, sitemap và robots
- `src/components/`: layout, sản phẩm, marketing, form và tương tác
- `src/data/catalog.ts`: toàn bộ dữ liệu demo
- `src/types/catalog.ts`: type dữ liệu
- `src/lib/`: định dạng giá, CTA, liên hệ và submit demo
- `public/images/`: vị trí asset thật trong tương lai

## Thay dữ liệu

Sửa `src/data/catalog.ts` để cập nhật sản phẩm, danh mục, kênh YouTube, ưu đãi, FAQ và thông tin website. Slug phải duy nhất và khớp đường dẫn mong muốn.

Giá dùng số nguyên VND. Đặt `price: null` để hiển thị “Liên hệ”. Các trạng thái hỗ trợ gồm `available`, `contact`, `coming-soon` và `out-of-stock`.

## Cấu hình môi trường

Tạo `.env.local` dựa trên `.env.example`. Khi còn là demo, giữ `NEXT_PUBLIC_DEMO_MODE=true` để robots chặn index. Trước production cần thay domain, URL liên hệ, nội dung pháp lý và dữ liệu thương mại thực tế.

## Kết nối backend sau này

Thay hàm trong `src/lib/demo-submit.ts` bằng Server Action, Route Handler hoặc API. UI form không cần thay đổi cấu trúc. Dữ liệu catalog có thể chuyển sang CMS/API bằng cách giữ nguyên các type trong `src/types/catalog.ts`.
# project-landing-page-demo-1
