import { NextResponse } from "next/server";
import { getAppOrigin } from "@/lib/env";
import { getSession } from "@/lib/session";

export async function POST() {
  const session = await getSession();
  session.destroy();

  return NextResponse.redirect(new URL("/login", getAppOrigin()), {
    status: 303,
  });
}
