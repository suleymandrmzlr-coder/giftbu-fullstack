import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { Role } from "@prisma/client";

// Basit demo register uç noktası. Production'da mutlaka şifre hash kullanılmalı.
export async function POST(req: Request) {
  const body = await req.json();
  const { email, password, role } = body as {
    email: string;
    password: string;
    role: Role;
  };

  // TODO: password hash ekle (bcrypt vs.)
  const user = await prisma.user.create({
    data: {
      email,
      password,
      role
    }
  });

  return NextResponse.json({ userId: user.id }, { status: 201 });
}
