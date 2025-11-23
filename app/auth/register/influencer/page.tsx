"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function InfluencerRegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    mainPlatform: "",
    instagram: "",
    tiktok: "",
    youtube: "",
    avgViews: "",
    niche: ""
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: /api/auth/register üzerinden INFLUENCER rolü ile kayıt
    console.log("Yeni influencer kaydı (INFLUENCER)", form);
    router.push("/influencer/dashboard");
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="card space-y-5">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            Influencer kaydı
          </h1>
          <p className="text-xs text-slate-400">
            Sosyal medya bilgilerin demo ortamında yalnızca tarayıcıda
            tutulacaktır.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div className="space-y-1">
            <label className="text-xs text-slate-300">Ad soyad</label>
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-300">E-posta</label>
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-300">Şifre</label>
            <input
              required
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs text-slate-300">Ana platform</label>
              <select
                name="mainPlatform"
                value={form.mainPlatform}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs outline-none focus:border-brand"
              >
                <option value="">Seç</option>
                <option value="instagram">Instagram</option>
                <option value="tiktok">TikTok</option>
                <option value="youtube">YouTube</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                Ortalama izlenme (son 30 gün)
              </label>
              <input
                name="avgViews"
                value={form.avgViews}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs outline-none focus:border-brand"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                Instagram kullanıcı adın
              </label>
              <input
                name="instagram"
                value={form.instagram}
                onChange={handleChange}
                placeholder="@kullanici"
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs outline-none focus:border-brand"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                TikTok kullanıcı adın
              </label>
              <input
                name="tiktok"
                value={form.tiktok}
                onChange={handleChange}
                placeholder="@kullanici"
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs outline-none focus:border-brand"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-300">YouTube kanal linki</label>
            <input
              name="youtube"
              value={form.youtube}
              onChange={handleChange}
              placeholder="https://youtube.com/@..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs outline-none focus:border-brand"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-300">Ana niş / kategori</label>
            <input
              name="niche"
              value={form.niche}
              onChange={handleChange}
              placeholder="anne & bebek, fitness, teknoloji..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs outline-none focus:border-brand"
            />
          </div>

          <button type="submit" className="btn-primary w-full text-sm">
            Kaydı tamamla
          </button>
        </form>
      </div>
    </div>
  );
}
