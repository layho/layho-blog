import db from "@/lib/db";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "blog-secret-change-me-in-production"
);

export async function createToken(username: string) {
  return new SignJWT({ username })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("24h")
    .sign(SECRET);
}

export async function verifyAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload.username as string;
  } catch {
    return null;
  }
}

export function verifyLogin(username: string, password: string) {
  const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username) as any;
  if (!user) return false;
  return user.password === password;
}
