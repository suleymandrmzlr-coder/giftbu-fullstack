import DashboardHeader from "@/app/_components/DashboardHeader";

export default function InfluencerDashboardPage() {
  return (
    <div className="space-y-4">
      <DashboardHeader
        title="Influencer paneli"
        subtitle="Marka iş birlikleri, bekleyen kampanyalar ve istatistiklerin."
      />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card">
          <p className="text-sm font-semibold">Açık kampanyalar</p>
          <p className="mt-2 text-xs text-slate-400">
            Satıcılar tarafından açılan ve kriterlerine uyan kampanyalar burada
            görünecek. /api/campaigns ile bağlanacak.
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-semibold">Başvurularım</p>
          <p className="mt-2 text-xs text-slate-400">
            /api/applications uç noktasına bağlandığında, yaptığın tüm başvurular
            burada listelenecek.
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-semibold">Performans özeti</p>
          <p className="mt-2 text-xs text-slate-400">
            Entegrasyon sonrası görüntülenme, tıklama ve dönüşüm verileri burada
            özetlenecek.
          </p>
        </div>
      </div>
    </div>
  );
}
