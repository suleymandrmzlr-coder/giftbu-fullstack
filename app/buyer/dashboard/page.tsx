import DashboardHeader from "@/app/_components/DashboardHeader";

export default function BuyerDashboardPage() {
  return (
    <div className="space-y-4">
      <DashboardHeader
        title="Alıcı paneli"
        subtitle="Test ürünlerini, bekleyen kampanyaları ve puanlarını burada görürsün."
      />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card">
          <p className="text-sm font-semibold">Bekleyen davetler</p>
          <p className="mt-2 text-xs text-slate-400">
            Şu anda demo modundasın, davet verisi yok. /api/campaigns uç
            noktasına bağlandığında burada gözükecek.
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-semibold">Tamamlanan kampanyalar</p>
          <p className="mt-2 text-xs text-slate-400">
            Gerçek entegrasyon olduğunda, yorum bıraktığın ürünler burada
            listelenecek.
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-semibold">Profil durumu</p>
          <p className="mt-2 text-xs text-slate-400">
            İlgi alanlarını güncellemek için yakında ayrı bir profil sayfası
            eklenebilir.
          </p>
        </div>
      </div>
    </div>
  );
}
