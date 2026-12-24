import { NextResponse } from "next/server";
import { auditAuthEvent } from "@/server/auth/audit";
import { clearSession, getSession } from "@/server/auth/session";

export async function POST(request: Request) {
  const session = await getSession();
  await clearSession();
  if (session) auditAuthEvent("auth.signOut", { subject: session.subject });
  return NextResponse.redirect(new URL("/", request.url));
}
