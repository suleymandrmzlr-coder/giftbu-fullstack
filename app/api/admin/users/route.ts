import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// Admin için basit kullanıcı listesi
export async function GET() {
  const users = await prisma.user.findMany({
    take: 100,
    orderBy: { createdAt: "desc" }
  });
  return NextResponse.json(users);
}
