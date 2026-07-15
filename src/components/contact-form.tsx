"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Send } from "lucide-react";
import { z } from "zod";
import { demoSubmit } from "@/src/lib/demo-submit";

const schema = z.object({
  name: z.string().min(2, "Vui lòng nhập họ tên"),
  phone: z.string().min(8, "Số điện thoại chưa hợp lệ"),
  email: z.string().email("Email chưa hợp lệ").or(z.literal("")),
  need: z.string().min(1, "Vui lòng chọn nhu cầu"),
  product: z.string(),
  message: z.string().min(10, "Nội dung cần ít nhất 10 ký tự"),
});
type ContactValues = z.infer<typeof schema>;
export function ContactForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactValues>({ resolver: zodResolver(schema), defaultValues: { name: "", phone: "", email: "", need: "", product: defaultProduct, message: "" } });
  const onSubmit = async (values: ContactValues) => { await demoSubmit(); setSuccess(true); reset({ ...values, name: "", phone: "", email: "", message: "" }); };
  if (success) return <div className="form-success"><CheckCircle2 /><h2>Đã nhận yêu cầu demo</h2><p>SMARTER TECH sẽ liên hệ lại theo thông tin bạn cung cấp. Form này chưa gửi dữ liệu ra bên ngoài.</p><button className="button button--primary" onClick={() => setSuccess(false)}>Gửi yêu cầu khác</button></div>;
  return <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate><div className="form-grid"><label>Họ tên *<input {...register("name")} aria-invalid={!!errors.name} />{errors.name ? <small>{errors.name.message}</small> : null}</label><label>Số điện thoại *<input {...register("phone")} aria-invalid={!!errors.phone} />{errors.phone ? <small>{errors.phone.message}</small> : null}</label><label>Email<input type="email" {...register("email")} aria-invalid={!!errors.email} />{errors.email ? <small>{errors.email.message}</small> : null}</label><label>Nhu cầu *<select {...register("need")}><option value="">Chọn nhu cầu</option><option>Hỏi mua sản phẩm</option><option>Hỏi thông tin sản phẩm</option><option>Tư vấn lựa chọn</option><option>Bảo hành hoặc hỗ trợ</option><option>Hợp tác</option><option>Khác</option></select>{errors.need ? <small>{errors.need.message}</small> : null}</label><label className="form-full">Sản phẩm quan tâm<input {...register("product")} /></label><label className="form-full">Nội dung *<textarea rows={5} {...register("message")} aria-invalid={!!errors.message} />{errors.message ? <small>{errors.message.message}</small> : null}</label></div><button className="button button--primary form-submit" disabled={isSubmitting}><Send size={17} /> {isSubmitting ? "Đang gửi..." : "Gửi yêu cầu"}</button></form>;
}

export function FaqList({ items }: { items: string[][] }) {
  return <div className="faq-list">{items.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>;
}
