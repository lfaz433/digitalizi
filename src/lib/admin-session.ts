export const ADMIN_SESSION_COOKIE = "digitalizi_admin_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  const secret = process.env.SUPABASE_JWT_SECRET;
  if (!secret) {
    throw new Error("SUPABASE_JWT_SECRET is not set");
  }
  return secret;
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sign(payload: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload)
  );
  return toHex(signature);
}

export async function createSessionToken(userId: string): Promise<string> {
  const exp = Date.now() + SESSION_DURATION_MS;
  const payload = `${userId}.${exp}`;
  const signature = await sign(payload);
  return `${payload}.${signature}`;
}

export async function readSessionToken(
  token: string | undefined
): Promise<{ userId: string } | null> {
  if (!token) return null;
  const [userId, expRaw, signature] = token.split(".");
  if (!userId || !expRaw || !signature) return null;

  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || Date.now() > exp) return null;

  const expectedSignature = await sign(`${userId}.${expRaw}`);
  if (expectedSignature !== signature) return null;

  return { userId };
}

export async function isValidSessionToken(
  token: string | undefined
): Promise<boolean> {
  return (await readSessionToken(token)) !== null;
}
