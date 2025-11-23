import { NextResponse } from "next/server";

// Ödeme başlatma iskeleti. Buraya iyzico / stripe entegrasyonu eklenecek.
export async function POST(req: Request) {
  const body = await req.json();
  const { campaignId, amount } = body as {
    campaignId: string;
    amount: number;
  };

  // TODO:
  // - campaignId doğrula
  // - ödeme sağlayıcısına istek at
  // - providerRef döndür
  console.log("Ödeme başlat (demo):", { campaignId, amount });

  return NextResponse.json(
    {
      ok: true,
      provider: "TODO_PAYMENT_PROVIDER",
      redirectUrl: "https://provider-payment-page.example",
      note: "Gerçek ortamda buraya iyzico / stripe yönlendirme linki gelecek."
    },
    { status: 200 }
  );
}
