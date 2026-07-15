import type { Metadata } from "next";

export const metadata: Metadata = { title: "Điều khoản sử dụng", alternates: { canonical: "/terms" } };
export default function TermsPage() { return <section className="section container prose-page"><p className="hero-eyebrow">ĐIỀU KHOẢN</p><h1>Điều khoản sử dụng</h1><p>Cập nhật: 15/07/2026</p><h2>Thông tin trình diễn</h2><p>Tên sản phẩm, giá bán, ưu đãi và tình trạng trên website được tạo cho mục đích trình diễn giao diện, không phải đề nghị bán hàng thực tế.</p><h2>Liên kết bên ngoài</h2><p>Các URL mạng xã hội đang là placeholder và sẽ được thay bằng địa chỉ chính thức trước khi phát hành.</p><h2>Quyền sở hữu nội dung</h2><p>Nội dung, nhận diện và hình ảnh chính thức sẽ được cập nhật theo tài sản do chủ dự án cung cấp.</p></section>; }
