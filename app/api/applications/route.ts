import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { Role, ApplicationStatus } from "@prisma/client";

// POST: kullanıcı kampanyaya başvurur
export async function POST(req: Request) {
  const body = await req.json();
  const { campaignId, userId, role } = body as {
    campaignId: string;
    userId: string;
    role: Role;
  };

  const app = await prisma.campaignApplication.create({
    data: {
      campaignId,
      userId,
      role
    }
  });

  return NextResponse.json(app, { status: 201 });
}

// PATCH: admin / satıcı başvuruyu onaylar / reddeder
export async function PATCH(req: Request) {
  const body = await req.json();
  const { applicationId, status } = body as {
    applicationId: string;
    status: ApplicationStatus;
  };

  const updated = await prisma.campaignApplication.update({
    where: { id: applicationId },
    data: { status }
  });

  return NextResponse.json(updated);
}
