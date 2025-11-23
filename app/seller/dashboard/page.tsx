import DashboardHeader from "@/app/_components/DashboardHeader";

export default function SellerDashboardPage() {
  return (
    <div className="space-y-4">
      <DashboardHeader
        title="Satıcı / Marka paneli"
        subtitle="Ürünlerini yönet, kampanya aç ve influencer akışını izle."
      />

      <div className="grid gap-4 md:grid-cols-[2fr,1.2fr]">
        <section className="space-y-3">
          <div className="card flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">Ürün yönetimi</p>
              <p className="mt-1 text-xs text-slate-400">
                Lansmana dahil edeceğin ürünleri ekle ve stokları takip et.
              </p>
            </div>
            <a href="/seller/products" className="btn-primary text-xs">
              Ürün listesine git
            </a>
          </div>
          <div className="card flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">Kampanyalar</p>
              <p className="mt-1 text-xs text-slate-400">
                Influencer ve alıcılarla yürüttüğün kampanyaları buradan
                yöneteceksin.
              </p>
            </div>
            <a href="/seller/campaigns" className="btn-primary text-xs">
              Kampanyaları aç
            </a>
          </div>
        </section>
        <aside className="card space-y-3 text-xs text-slate-300">
          <p className="font-semibold">MVP notları</p>
          <ul className="list-disc space-y-1 pl-4 text-slate-400">
            <li>
              Şu anda tüm veriler demo düzeyinde, frontend tarafında tutuluyor.
            </li>
            <li>
              Gerçek ortamda ürün, kampanya ve ödeme akışları için Prisma +
              PostgreSQL bağlanacak.
            </li>
            <li>
              Ödeme entegrasyonu için /api/payments uçları hazır; provider
              ekibiniz tarafından doldurulabilir.
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
