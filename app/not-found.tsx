import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() { return <section className="not-found"><SearchX /><h1>Không tìm thấy trang</h1><p>Nội dung bạn tìm kiếm có thể đã thay đổi hoặc chưa tồn tại.</p><Link href="/" className="button button--primary">Về trang chủ</Link></section>; }
