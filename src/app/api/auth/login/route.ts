import { cookies } from "next/headers";
import {
  SESSION_COOKIE,
  createSessionToken,
  getAdminPassword,
  verifyPassword,
} from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!getAdminPassword()) {
    return Response.json(
      {
        error:
          "Panel şifresi ayarlanmamış. .env.local dosyasına ADMIN_PASSWORD ekleyin.",
      },
      { status: 500 },
    );
  }

  try {
    const { password } = await request.json();

    if (!password || !verifyPassword(password)) {
      return Response.json({ error: "Hatalı şifre." }, { status: 401 });
    }

    const token = createSessionToken();
    const cookieStore = await cookies();

    cookieStore.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return Response.json({ message: "Giriş başarılı." });
  } catch {
    return Response.json({ error: "Giriş yapılamadı." }, { status: 500 });
  }
}
