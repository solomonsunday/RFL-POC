import { NextRequest, NextResponse } from "next/server";
import { MockOidcAdapter } from "@/server/auth/adapters";
import { OidcAdapterImpl } from "@/server/auth/oidc-adapter";

export async function GET(request: NextRequest) {
  const returnTo = request.nextUrl.searchParams.get("returnTo") ?? "/";
  const adapter =
    process.env.USE_MOCKS === "true"
      ? new MockOidcAdapter()
      : new OidcAdapterImpl();
  const signIn = await adapter.beginSignIn(returnTo);
  const response = NextResponse.redirect(new URL(signIn.url, request.url));
  response.cookies.set("rfl_oidc_state", signIn.state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });
  return response;
}
