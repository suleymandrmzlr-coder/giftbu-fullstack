"use client";

import { useState } from "react";
import DashboardHeader from "@/app/_components/DashboardHeader";

type Product = {
  id: number;
  name: string;
  sku: string;
  category: string;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [category, setCategory] = useState("");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Product = {
      id: Date.now(),
      name,
      sku,
      category
    };
    setProducts((prev) => [...prev, newProduct]);
    setName("");
    setSku("");
    setCategory("");

    // TODO: /api/products POST ile backend'e de kaydet
    console.log("Yeni ürün (frontend demo):", newProduct);
  };

  return (
    <div className="space-y-4">
      <DashboardHeader
        title="Ürün listesi"
        subtitle="Gerçek sistemde burası depo / katalog verisiyle çalışacak."
      />

      <div className="grid gap-4 md:grid-cols-[1.3fr,2fr]">
        <form onSubmit={handleAdd} className="card space-y-3 text-sm">
          <p className="font-semibold">Yeni ürün ekle (demo)</p>
          <div className="space-y-1">
            <label className="text-xs text-slate-300">Ürün adı</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-300">SKU / Barkod</label>
            <input
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-300">Kategori</label>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Örn. BCAA, vitamin, pet ödülü..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <button type="submit" className="btn-primary w-full text-sm">
            Ürünü ekle
          </button>
        </form>

        <div className="card space-y-3 text-sm">
          <p className="font-semibold">Eklenen ürünler (yalnızca ön yüz)</p>
          {products.length === 0 ? (
            <p className="text-xs text-slate-400">
              Henüz ürün yok. Demo olarak birkaç ürün ekleyip yatırımcıya akışı
              gösterebilirsin.
            </p>
          ) : (
            <ul className="space-y-2 text-xs">
              {products.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2"
                >
                  <div>
                    <p className="font-medium text-slate-100">{p.name}</p>
                    <p className="text-[10px] text-slate-400">
                      SKU: {p.sku || "-"} · Kategori: {p.category || "-"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
