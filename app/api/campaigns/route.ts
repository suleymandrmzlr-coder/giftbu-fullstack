import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { CampaignStatus } from "@prisma/client";

// GET: kampanya listesi
export async function GET() {
  const campaigns = await prisma.campaign.findMany({
    include: { products: true }
  });
  return NextResponse.json(campaigns);
}

// POST: yeni kampanya oluştur (satıcı için)
export async function POST(req: Request) {
  const body = await req.json();
  const { sellerId, name, budget, target } = body as {
    sellerId: string;
    name: string;
    budget?: number;
    target?: string;
  };

  const campaign = await prisma.campaign.create({
    data: {
      sellerId,
      name,
      budget,
      target,
      status: CampaignStatus.DRAFT
    }
  });

  return NextResponse.json(campaign, { status: 201 });
}
