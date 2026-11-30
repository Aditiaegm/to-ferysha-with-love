import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  COOKIE_NAME,
  createAuthToken,
  verifyPassword,
} from "@/lib/auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const password = body?.password;

    if (!password || typeof password !== "string") {
      return NextResponse.json(
        { error: "Masukkan password-nya dulu ya, Ferysha ♡" },
        { status: 400 }
      );
    }

    if (!verifyPassword(password)) {
      return NextResponse.json(
        { error: "Ups, password-nya masih salah nih. Coba ingat-ingat tanggal spesial kita!" },
        { status: 401 }
      );
    }

    const token = createAuthToken();
    const cookieStore = await cookies();

    cookieStore.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return NextResponse.json({ unlocked: true });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan. Coba lagi sebentar ya." },
      { status: 500 }
    );
  }
}
