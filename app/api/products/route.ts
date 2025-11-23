import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// GET: tüm ürünleri listele (filtreler ileride eklenebilir)
export async function GET() {
  const products = await prisma.product.findMany({
    include: { seller: true }
  });
  return NextResponse.json(products);
}

// POST: yeni ürün oluştur (auth kontrolü eklenmeli)
export async function POST(req: Request) {
  const body = await req.json();
  const { sellerId, name, sku, category, description } = body as {
    sellerId: string;
    name: string;
    sku?: string;
    category?: string;
    description?: string;
  };

  const product = await prisma.product.create({
    data: {
      sellerId,
      name,
      sku,
      category,
      description
    }
  });

  return NextResponse.json(product, { status: 201 });
}
