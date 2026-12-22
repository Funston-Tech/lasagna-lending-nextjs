import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { getAppOrigin, getSessionSecret } from "@/lib/env";

export interface SessionData {
  userId: number;
}

export async function getSession() {
  return getIronSession<SessionData>(await cookies(), {
    cookieName: "lasagna_lending_session",
    password: getSessionSecret(),
    ttl: 60 * 60 * 24 * 7,
    cookieOptions: {
      httpOnly: true,
      sameSite: "lax",
      secure: getAppOrigin().startsWith("https:"),
      path: "/",
    },
  });
}
