import DashboardHeader from "@/app/_components/DashboardHeader";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-4">
      <DashboardHeader
        title="Admin paneli"
        subtitle="Kullanıcılar, kampanyalar, ödemeler ve fraud denetimleri için genel bakış."
      />
      <div className="grid gap-4 md:grid-cols-4">
        <div className="card">
          <p className="text-sm font-semibold">Kullanıcı yönetimi</p>
          <p className="mt-2 text-xs text-slate-400">
            /admin/users sayfası üzerinden tüm kullanıcı rolleri görüntülenip
            düzenlenebilir (şimdilik sadece iskelet).
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-semibold">Kampanya onayları</p>
          <p className="mt-2 text-xs text-slate-400">
            Kampanya durumlarını yönetmek için /admin/campaigns sayfası
            kullanılacak.
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-semibold">Ödeme akışı</p>
          <p className="mt-2 text-xs text-slate-400">
            /api/payments ve /api/payouts uç noktaları ile ödeme ve kazançlar
            yönetilecek.
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-semibold">Fraud / güvenlik</p>
          <p className="mt-2 text-xs text-slate-400">
            Şüpheli aktiviteler için loglama ve basit kurallar ileride eklenir.
          </p>
        </div>
      </div>
    </div>
  );
}
