import crypto from "crypto";

export const SESSION_COOKIE = "mm_admin_session";
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 gün

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || "mor-murekkep-gizli-anahtar-degistirin";
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "";
}

export function createSessionToken(): string {
  const payload = Date.now().toString();
  const sig = crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string): boolean {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  const expected = crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
  if (sig !== expected) return false;

  const created = parseInt(payload, 10);
  if (Number.isNaN(created)) return false;

  return Date.now() - created < MAX_AGE_MS;
}

export function verifyPassword(input: string): boolean {
  const expected = getAdminPassword();
  if (!expected) return false;

  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;

  return crypto.timingSafeEqual(a, b);
}
