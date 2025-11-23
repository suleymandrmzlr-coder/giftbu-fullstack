import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Giftbu Fullstack Portal",
  description: "Lansman, influencer ve satış artırma odaklı tam portal iskeleti"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-4 py-6">
          <header className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/80 px-5 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-soft text-brand">
                G
              </div>
              <div>
                <p className="text-sm font-semibold">Giftbu Portal</p>
                <p className="text-xs text-slate-400">
                  Fullstack iskelet · Next.js + Prisma
                </p>
              </div>
            </div>
            <nav className="flex gap-3 text-sm text-slate-300">
              <a href="/" className="hover:text-white">
                Ana sayfa
              </a>
              <a href="/auth/login" className="hover:text-white">
                Giriş
              </a>
              <a href="/auth/register/buyer" className="hover:text-white">
                Kayıt ol
              </a>
              <a href="/admin/dashboard" className="hover:text-white">
                Admin
              </a>
            </nav>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-slate-800 pt-3 text-xs text-slate-500">
            Giftbu · Fullstack iskelet · API ve veritabanı bağlantısı için
            Prisma + PostgreSQL kullanacak şekilde tasarlandı.
          </footer>
        </div>
      </body>
    </html>
  );
}
