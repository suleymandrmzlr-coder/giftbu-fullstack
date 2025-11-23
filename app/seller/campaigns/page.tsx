"use client";

import { useState } from "react";
import DashboardHeader from "@/app/_components/DashboardHeader";

type Campaign = {
  id: number;
  name: string;
  budget: string;
  target: string;
};

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [target, setTarget] = useState("");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const c: Campaign = {
      id: Date.now(),
      name,
      budget,
      target
    };
    setCampaigns((prev) => [...prev, c]);
    setName("");
    setBudget("");
    setTarget("");

    // TODO: /api/campaigns POST ile backend'e de kaydet
    console.log("Yeni kampanya (frontend demo):", c);
  };

  return (
    <div className="space-y-4">
      <DashboardHeader
        title="Kampanya akışı"
        subtitle="Influencer ve alıcılarla paylaşacağın kampanyaları burada tasarlarsın."
      />

      <div className="grid gap-4 md:grid-cols-[1.3fr,2fr]">
        <form onSubmit={handleAdd} className="card space-y-3 text-sm">
          <p className="font-semibold">Yeni kampanya oluştur (demo)</p>
          <div className="space-y-1">
            <label className="text-xs text-slate-300">Kampanya adı</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Örn. BCAA lansmanı - sporcular"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-300">Bütçe</label>
            <input
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="Örn. 50.000 TL"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-300">Hedef kitle</label>
            <input
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="Örn. 18-30 sporcular, online alışveriş ağırlıklı"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <button type="submit" className="btn-primary w-full text-sm">
            Kampanyayı ekle
          </button>
        </form>

        <div className="card space-y-3 text-sm">
          <p className="font-semibold">Taslak kampanyalar (yalnızca ön yüz)</p>
          {campaigns.length === 0 ? (
            <p className="text-xs text-slate-400">
              Henüz kampanya eklemedin. Demo için birkaç örnek oluşturup
              yatırımcıya süreci gösterebilirsin.
            </p>
          ) : (
            <ul className="space-y-2 text-xs">
              {campaigns.map((c) => (
                <li
                  key={c.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2"
                >
                  <p className="font-medium text-slate-100">{c.name}</p>
                  <p className="text-[10px] text-slate-400">
                    Bütçe: {c.budget || "-"} · Hedef: {c.target || "-"}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
