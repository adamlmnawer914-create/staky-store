import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getAdminCredentials,
  safeCompare,
} from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(4),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "يرجى إدخال بريد إلكتروني وكلمة مرور صالحة." }, { status: 400 });
    }

    const creds = getAdminCredentials();
    const emailMatch = safeCompare(parsed.data.email.toLowerCase(), creds.email);
    const passMatch = safeCompare(parsed.data.password, creds.password);

    if (!emailMatch || !passMatch) {
      return NextResponse.json({ error: "بيانات الدخول غير صحيحة." }, { status: 401 });
    }

    const token = createSessionToken(creds.email);
    const response = NextResponse.json({ success: true, email: creds.email });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "حدث خطأ أثناء تسجيل الدخول." }, { status: 500 });
  }
}
