const crypto = require("crypto");

const COOKIE_NAME = "shifa_session";

const SESSION_DURATION = 60 * 60 * 2; // 2 hours

// Generate secure session token
function createSession() {
  const payload = {
    expiresAt: Date.now() + SESSION_DURATION * 1000,
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString(
    "base64url",
  );

  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    throw new Error("SESSION_SECRET is missing");
  }

  const signature = crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

// Verify session token
function verifySession(token) {
  if (!token || typeof token !== "string") {
    return false;
  }

  const parts = token.split(".");

  if (parts.length !== 2) {
    return false;
  }

  const [payload, signature] = parts;

  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    return false;
  }

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest();

  let actualSignature;

  try {
    actualSignature = Buffer.from(signature, "base64url");
  } catch {
    return false;
  }

  if (
    actualSignature.length !== expectedSignature.length ||
    !crypto.timingSafeEqual(actualSignature, expectedSignature)
  ) {
    return false;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString());

    return Number.isFinite(decoded.expiresAt) && decoded.expiresAt > Date.now();
  } catch {
    return false;
  }
}

// Read cookies
function getCookie(req, name) {
  const cookies = req.headers.cookie || "";

  const cookie = cookies
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${name}=`));

  return cookie ? decodeURIComponent(cookie.substring(name.length + 1)) : null;
}

// Set session cookie
function setSessionCookie(res, token) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";

  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Strict; Max-Age=${SESSION_DURATION}${secure}`,
  );
}

// Clear session cookie
function clearSessionCookie(res) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";

  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Strict; Max-Age=0${secure}`,
  );
}

// Check current session
function isAuthenticated(req) {
  const token = getCookie(req, COOKIE_NAME);

  return verifySession(token);
}

module.exports = {
  createSession,
  verifySession,
  getCookie,
  setSessionCookie,
  clearSessionCookie,
  isAuthenticated,
};
