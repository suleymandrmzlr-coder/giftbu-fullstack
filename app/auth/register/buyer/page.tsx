"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const interestOptions = [
  "Teknoloji",
  "Anne & Bebek",
  "Kozmetik",
  "Ev & Yaşam",
  "Spor",
  "Pet"
];

export default function BuyerRegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    interests: [] as string[]
  });
  const router = useRouter();

  const toggleInterest = (item: string) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(item)
        ? prev.interests.filter((i) => i !== item)
        : [...prev.interests, item]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: /api/auth/register üzerinden BUYER rolü ile kayıt
    console.log("Yeni alıcı kaydı (BUYER)", form);
    router.push("/buyer/dashboard");
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="card space-y-5">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            Alıcı / Deneyimleyen kaydı
          </h1>
          <p className="text-xs text-slate-400">
            İlgi alanlarına göre sana uygun lansmanları göstereceğiz.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1 text-sm">
            <label className="text-xs text-slate-300">Ad soyad</label>
            <input
              required
              value={form.name}
              onChange={(e) =>
                setForm((p) => ({ ...p, name: e.target.value }))
              }
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1 text-sm">
            <label className="text-xs text-slate-300">E-posta</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) =>
                setForm((p) => ({ ...p, email: e.target.value }))
              }
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1 text-sm">
            <label className="text-xs text-slate-300">Şifre</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) =>
                setForm((p) => ({ ...p, password: e.target.value }))
              }
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>

          <div className="space-y-2 text-xs">
            <p className="text-slate-300">İlgi alanların</p>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map((item) => {
                const active = form.interests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleInterest(item)}
                    className={`rounded-full border px-3 py-1 ${
                      active
                        ? "border-brand bg-brand-soft text-brand"
                        : "border-slate-700 bg-slate-900 text-slate-200"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <button type="submit" className="btn-primary w-full text-sm">
            Kaydı tamamla
          </button>
        </form>
      </div>
    </div>
  );
}
