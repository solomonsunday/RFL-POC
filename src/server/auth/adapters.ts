import type { AppRole, AuthenticatedSession } from "./types";

export interface OidcAdapter {
  beginSignIn(returnTo: string): Promise<{ url: string; state: string }>;
  completeSignIn(
    code: string,
    state: string,
  ): Promise<Omit<AuthenticatedSession, "expiresAt">>;
}

export class MockOidcAdapter implements OidcAdapter {
  async beginSignIn(returnTo: string) {
    const state = returnTo;
    return { url: `/api/auth/callback?state=${encodeURIComponent(state)}`, state };
  }

  async completeSignIn(
    _code: string,
    state: string,
  ): Promise<Omit<AuthenticatedSession, "expiresAt">> {
    const roles: AppRole[] = state.includes("hr") ? ["hr"] : ["employee"];
    return {
      subject: roles.includes("hr") ? "hr-1" : "employee-1",
      roles,
      caseIds: ["case-1"],
    };
  }
}
