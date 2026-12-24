import { NextRequest, NextResponse } from "next/server";
import { MockOidcAdapter } from "@/server/auth/adapters";
import { OidcAdapterImpl } from "@/server/auth/oidc-adapter";
import { auditAuthEvent } from "@/server/auth/audit";
import { COOKIE_NAME, serializeSessionCookie } from "@/server/auth/session";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code") ?? "";
  const state = request.nextUrl.searchParams.get("state");
  const savedState = request.cookies.get("rfl_oidc_state")?.value;
  if (!state || (process.env.USE_MOCKS !== "true" && !savedState)) {
    return NextResponse.json({ error: "Invalid sign-in state" }, { status: 400 });
  }
  const stateMatches =
    process.env.USE_MOCKS === "true"
      ? true
      : Boolean(savedState?.startsWith(`${state}.`));
  if (!stateMatches) {
    return NextResponse.json({ error: "Invalid sign-in state" }, { status: 400 });
  }
  const adapter =
    process.env.USE_MOCKS === "true"
      ? new MockOidcAdapter()
      : new OidcAdapterImpl();
  const identity = await adapter.completeSignIn(code, state);
  const session = {
    ...identity,
    expiresAt: Date.now() + 8 * 60 * 60 * 1000,
  };
  auditAuthEvent("auth.signIn", { subject: identity.subject });
  const returnTo =
    process.env.USE_MOCKS === "true"
      ? decodeURIComponent(savedState ?? state)
      : decodeURIComponent(savedState?.slice(state.length + 1) ?? "/");
  const response = NextResponse.redirect(new URL(returnTo || "/", request.url));
  response.cookies.set(COOKIE_NAME, serializeSessionCookie(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(session.expiresAt),
  });
  response.cookies.delete("rfl_oidc_state");
  return response;
}
