"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CirclePlay, ExternalLink, Mail, Menu, Phone, Search, Share2, X } from "lucide-react";
import { categories, siteConfig } from "@/src/data/catalog";

const nav = [
  ["/", "Trang chủ"], ["/products", "Sản phẩm"], ["/categories", "Danh mục"],
  ["/deals", "Ưu đãi"], ["/about", "Về chúng tôi"], ["/contact", "Liên hệ"],
];

export function Logo() {
  return <Link href="/" className="logo" aria-label="SMARTER TECH - Trang chủ"><span className="logo-mark">ST</span><span><strong>SMARTER TECH</strong><small>Công nghệ tốt hơn</small></span></Link>;
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Điều hướng chính">
          {nav.map(([href, label]) => <Link key={href} href={href} className={pathname === href || (href !== "/" && pathname.startsWith(href)) ? "active" : ""}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <Link href="/products" className="icon-button" aria-label="Tìm kiếm sản phẩm"><Search size={20} /></Link>
          <a href={siteConfig.youtubeHubUrl} className="button button--primary header-youtube"><CirclePlay size={18} /> Xem kênh YouTube</a>
          <button className="icon-button menu-button" aria-label="Mở menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}><Menu /></button>
        </div>
      </div>
      {open ? <div className="nav-overlay" onMouseDown={() => setOpen(false)}><div id="mobile-menu" className="mobile-nav" role="dialog" aria-modal="true" aria-label="Menu di động" onMouseDown={(event) => event.stopPropagation()}>
        <div className="mobile-nav__head"><Logo /><button className="icon-button" aria-label="Đóng menu" onClick={() => setOpen(false)}><X /></button></div>
        <nav>{nav.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}</nav>
        <a href={siteConfig.youtubeHubUrl} className="button button--youtube"><CirclePlay size={18} /> Xem kênh YouTube</a>
        <Link href="/contact" className="button button--outline" onClick={() => setOpen(false)}>Liên hệ tư vấn</Link>
      </div></div> : null}
    </header>
  );
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-grid">
    <div><Logo /><p>Catalog công nghệ được chọn lọc, kết nối cùng nội dung trải nghiệm thực tế từ ba kênh YouTube.</p><div className="socials"><a href={siteConfig.facebookUrl} aria-label="Facebook"><Share2 /></a><a href={siteConfig.youtubeHubUrl} aria-label="YouTube"><CirclePlay /></a><a href={`mailto:${siteConfig.email}`} aria-label="Email"><Mail /></a></div></div>
    <div><h2>Danh mục</h2>{categories.slice(0, 6).map((item) => <Link key={item.id} href={`/categories/${item.slug}`}>{item.name}</Link>)}</div>
    <div><h2>Chính sách</h2><Link href="/privacy">Chính sách bảo mật</Link><Link href="/terms">Điều khoản sử dụng</Link><Link href="/contact">Câu hỏi thường gặp</Link><Link href="/about">Về SMARTER TECH</Link></div>
    <div><h2>Liên hệ</h2><p><Phone size={16} /> {siteConfig.phone}</p><p><Mail size={16} /> {siteConfig.email}</p><p>{siteConfig.address}</p><Link href="/contact" className="footer-contact">Gửi yêu cầu <ExternalLink size={14} /></Link></div>
  </div><div className="container footer-bottom"><span>© 2026 SMARTER TECH. Bản demo trình diễn.</span><span>Thông tin và giá chỉ mang tính minh họa.</span></div></footer>;
}
