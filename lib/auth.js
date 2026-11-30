import crypto from "node:crypto";

export const COOKIE_NAME = "ferysha_surprise_auth";

function getSecret() {
  return process.env.AUTH_SECRET || "fallback-dev-secret-change-me";
}

export function createAuthToken() {
  const payload = "unlocked:ferysha";
  const signature = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${signature}`;
}

export function verifyAuthToken(token) {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const expected = createAuthToken();
  const tokenBuf = Buffer.from(token);
  const expectedBuf = Buffer.from(expected);

  if (tokenBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(tokenBuf, expectedBuf);
}

export function verifyPassword(inputPassword) {
  const expected = process.env.SURPRISE_PASSWORD || "221026";
  if (!inputPassword || typeof inputPassword !== "string") return false;

  const inputBuf = Buffer.from(inputPassword.trim());
  const expectedBuf = Buffer.from(expected);

  if (inputBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(inputBuf, expectedBuf);
}
