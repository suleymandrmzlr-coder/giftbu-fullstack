"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SellerRegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    companyName: "",
    brandName: "",
    taxNumber: "",
    address: "",
    contactPerson: "",
    email: "",
    phone: "",
    categories: "",
    marketplaces: ""
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: /api/auth/register üzerinden SELLER rolü ile kayıt
    console.log("Yeni satıcı kaydı (SELLER)", form);
    router.push("/seller/dashboard");
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="card space-y-5">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            Satıcı / Marka kaydı
          </h1>
          <p className="text-xs text-slate-400">
            Bu bilgiler demo ortamında yalnızca tarayıcıda tutulur.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 text-sm md:grid-cols-2">
          <div className="space-y-1 md:col-span-2">
            <label className="text-xs text-slate-300">Şirket ünvanı</label>
            <input
              required
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-300">Marka adı</label>
            <input
              required
              name="brandName"
              value={form.brandName}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-300">Vergi no</label>
            <input
              name="taxNumber"
              value={form.taxNumber}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-300">Yetkili kişi</label>
            <input
              name="contactPerson"
              value={form.contactPerson}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-300">E-posta</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-300">Telefon</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs text-slate-300">
              Aktif satış yaptığınız pazar yerleri
            </label>
            <input
              name="marketplaces"
              value={form.marketplaces}
              onChange={handleChange}
              placeholder="Trendyol, Hepsiburada, Amazon..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs outline-none focus:border-brand"
            />
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs text-slate-300">
              Temel ürün kategorileriniz
            </label>
            <textarea
              name="categories"
              value={form.categories}
              onChange={handleChange}
              rows={3}
              placeholder="Kozmetik, gıda takviyesi, pet ürünleri..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs outline-none focus:border-brand"
            />
          </div>

          <div className="md:col-span-2">
            <button type="submit" className="btn-primary w-full text-sm">
              Kaydı tamamla
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
