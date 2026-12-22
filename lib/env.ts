export function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must contain at least 32 characters.");
  }

  return secret;
}

export function getAppOrigin(): string {
  const origin = process.env.APP_ORIGIN;

  if (!origin) {
    throw new Error("APP_ORIGIN is required.");
  }

  try {
    const url = new URL(origin);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("Unsupported protocol.");
    }

    return url.origin;
  } catch {
    throw new Error("APP_ORIGIN must be a valid HTTP or HTTPS URL.");
  }
}
