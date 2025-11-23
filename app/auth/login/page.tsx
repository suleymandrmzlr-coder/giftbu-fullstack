"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type UserType = "buyer" | "influencer" | "seller" | "admin";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<UserType>("buyer");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // TODO: /api/auth/login ile gerçek oturum açma yapılacak.
    console.log("Giriş denemesi", { email, userType });

    setTimeout(() => {
      if (userType === "buyer") router.push("/buyer/dashboard");
      else if (userType === "influencer") router.push("/influencer/dashboard");
      else if (userType === "seller") router.push("/seller/dashboard");
      else router.push("/admin/dashboard");
    }, 500);
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="card space-y-5">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            Giftbu&apos;ya giriş yap
          </h1>
          <p className="text-xs text-slate-400">
            Demo mod: Herhangi bir mail / şifre ile giriş yapabilirsin. Sonra
            backend ekibi /api/auth/login uç noktasını dolduracak.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1 text-sm">
            <label className="text-xs text-slate-300">E-posta</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="space-y-1 text-sm">
            <label className="text-xs text-slate-300">Şifre</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>

          <div className="space-y-1 text-xs">
            <p className="text-slate-300">Rolünü seç</p>
            <div className="flex flex-wrap gap-2 text-xs">
              {[
                { id: "buyer", label: "Alıcı" },
                { id: "influencer", label: "Influencer" },
                { id: "seller", label: "Satıcı / Marka" },
                { id: "admin", label: "Admin" }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setUserType(opt.id as UserType)}
                  className={`rounded-full border px-3 py-1 ${
                    userType === opt.id
                      ? "border-brand bg-brand-soft text-brand"
                      : "border-slate-700 bg-slate-900 text-slate-200"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary w-full text-sm"
            disabled={loading}
          >
            {loading ? "Giriş yapılıyor..." : "Giriş yap"}
          </button>
        </form>
      </div>
    </div>
  );
}
