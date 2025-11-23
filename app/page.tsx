export default function HomePage() {
  return (
    <div className="grid gap-6 md:grid-cols-[2fr,1.3fr]">
      <section className="card relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(79,70,229,0.25),transparent_60%)]" />
        <div className="relative space-y-5">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Giftbu lansman & influencer portalı
          </h1>
          <p className="max-w-xl text-sm text-slate-300">
            Bu proje, ürün lansmanlarını yönetmek, influencer ve alıcıları
            segmentlere ayırmak ve satış hacmini artırmak için tasarlanmış
            fullstack bir iskelet yapıdır. Şu an demo modunda; API uçları ve
            veritabanı şeması hazır, entegrasyon ekibiniz tarafından
            doldurulabilir.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="/auth/login" className="btn-primary">
              Giriş yap
            </a>
            <a
              href="/auth/register/seller"
              className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:border-brand hover:text-white"
            >
              Satıcı olarak başla
            </a>
          </div>
          <div className="mt-6 grid gap-3 text-xs text-slate-300 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-900/70 p-3">
              <p className="font-semibold">Satıcı modülü</p>
              <p className="mt-1 text-slate-400">
                Ürün, kampanya ve bütçe yönetimi API altyapısı.
              </p>
            </div>
            <div className="rounded-xl bg-slate-900/70 p-3">
              <p className="font-semibold">Influencer modülü</p>
              <p className="mt-1 text-slate-400">
                Profil, başvuru ve performans izleme tabloları.
              </p>
            </div>
            <div className="rounded-xl bg-slate-900/70 p-3">
              <p className="font-semibold">Alıcı deneyimi</p>
              <p className="mt-1 text-slate-400">
                Segment bazlı kampanya önerme mantığı için zemin.
              </p>
            </div>
          </div>
        </div>
      </section>
      <aside className="card space-y-4 text-sm">
        <p className="font-medium">Teknik özet</p>
        <ul className="list-disc space-y-1 pl-4 text-xs text-slate-300">
          <li>Next.js App Router + TypeScript</li>
          <li>Prisma ile PostgreSQL / Supabase şeması</li>
          <li>/api altında auth, ürün, kampanya, ödeme uçları iskeletleri</li>
          <li>Admin paneli için temel sayfalar</li>
        </ul>
      </aside>
    </div>
  );
}
