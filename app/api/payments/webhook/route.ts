// Ödeme sağlayıcısından geri dönüş için webhook iskeleti.
// Örn. iyzico / stripe bu endpoint'e POST atacak.

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const rawBody = await req.text();

  // TODO:
  // - İmzayı / secret key'i doğrula
  // - Ödeme durumuna göre Payment tablosunu güncelle
  console.log("Webhook payload (demo):", rawBody.slice(0, 200));

  return NextResponse.json({ ok: true });
}
