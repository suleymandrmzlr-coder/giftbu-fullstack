import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// Basit demo login: production için JWT / session sistemi eklenmeli.
export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body as { email: string; password: string };

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user || user.password !== password) {
    // TODO: hashed password ile karşılaştır
    return NextResponse.json({ error: "Geçersiz bilgiler" }, { status: 401 });
  }

  // TODO: JWT üret ve cookie'ye koy
  return NextResponse.json(
    {
      userId: user.id,
      role: user.role
    },
    { status: 200 }
  );
}
