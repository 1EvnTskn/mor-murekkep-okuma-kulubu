// Edge middleware için — Node crypto kullanılamaz

export const SESSION_COOKIE = "mm_admin_session";
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || "mor-murekkep-gizli-anahtar-degistirin";
}

async function hmacHex(message: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifySessionTokenEdge(token: string): Promise<boolean> {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  const expected = await hmacHex(payload, getSecret());
  if (sig !== expected) return false;

  const created = parseInt(payload, 10);
  if (Number.isNaN(created)) return false;

  return Date.now() - created < MAX_AGE_MS;
}
