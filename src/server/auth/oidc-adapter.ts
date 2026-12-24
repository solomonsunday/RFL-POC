import "server-only";

import { createPublicKey, verify } from "node:crypto";
import type { OidcAdapter } from "./adapters";
import type { AppRole, AuthenticatedSession } from "./types";

interface DiscoveryDocument {
  authorization_endpoint: string;
  token_endpoint: string;
  jwks_uri: string;
  issuer: string;
}

export class OidcAdapterImpl implements OidcAdapter {
  async beginSignIn(returnTo: string) {
    const discovery = await this.discovery();
    const state = randomState();
    const url = new URL(discovery.authorization_endpoint);
    url.searchParams.set("client_id", process.env.OIDC_CLIENT_ID ?? "");
    url.searchParams.set("redirect_uri", callbackUrl());
    url.searchParams.set("response_type", "code");
    url.searchParams.set("scope", "openid profile");
    url.searchParams.set("state", state);
    url.searchParams.set("nonce", randomState());
    return { url: url.toString(), state: `${state}.${encodeURIComponent(returnTo)}` };
  }

  async completeSignIn(
    code: string,
  ): Promise<Omit<AuthenticatedSession, "expiresAt">> {
    const discovery = await this.discovery();
    const response = await fetch(discovery.token_endpoint, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: callbackUrl(),
        client_id: process.env.OIDC_CLIENT_ID ?? "",
        client_secret: process.env.OIDC_CLIENT_SECRET ?? "",
      }),
    });
    if (!response.ok) throw new Error("OIDC token exchange failed");
    const tokenResult = (await response.json()) as { id_token?: string };
    if (!tokenResult.id_token) throw new Error("OIDC response missing ID token");
    const claims = await this.verifyIdToken(tokenResult.id_token, discovery);
    const subject =
      typeof claims.sub === "string" ? claims.sub : undefined;
    if (!subject) throw new Error("OIDC response missing subject");
    const roles = roleClaims(claims);
    return { subject, roles, caseIds: [] };
  }

  private async discovery(): Promise<DiscoveryDocument> {
    const issuer = process.env.OIDC_ISSUER;
    if (!issuer) throw new Error("OIDC_ISSUER is required");
    const response = await fetch(
      `${issuer.replace(/\/$/, "")}/.well-known/openid-configuration`,
    );
    if (!response.ok) throw new Error("OIDC discovery failed");
    return (await response.json()) as DiscoveryDocument;
  }

  private async verifyIdToken(
    token: string,
    discovery: DiscoveryDocument,
  ): Promise<Record<string, unknown>> {
    const [headerPart, payloadPart, signaturePart, ...extra] = token.split(".");
    if (!headerPart || !payloadPart || !signaturePart || extra.length > 0) {
      throw new Error("Invalid OIDC ID token");
    }
    const header = JSON.parse(
      Buffer.from(headerPart, "base64url").toString("utf8"),
    ) as { kid?: string; alg?: string };
    if (header.alg !== "RS256" || !header.kid) {
      throw new Error("Unsupported OIDC ID token signature");
    }
    const jwksResponse = await fetch(discovery.jwks_uri);
    if (!jwksResponse.ok) throw new Error("OIDC JWKS fetch failed");
    const jwks = (await jwksResponse.json()) as {
      keys: Array<Record<string, unknown> & { kid?: string }>;
    };
    const jwk = jwks.keys.find((key) => key.kid === header.kid);
    if (!jwk) throw new Error("OIDC signing key not found");
    const publicKey = createPublicKey({ key: jwk, format: "jwk" });
    const valid = verify(
      "RSA-SHA256",
      Buffer.from(`${headerPart}.${payloadPart}`),
      publicKey,
      Buffer.from(signaturePart, "base64url"),
    );
    if (!valid) throw new Error("Invalid OIDC ID token signature");
    const claims = JSON.parse(
      Buffer.from(payloadPart, "base64url").toString("utf8"),
    ) as Record<string, unknown>;
    if (claims.iss !== discovery.issuer) throw new Error("Invalid OIDC issuer");
    if (
      typeof claims.aud === "string"
        ? claims.aud !== process.env.OIDC_CLIENT_ID
        : !Array.isArray(claims.aud) ||
          !claims.aud.includes(process.env.OIDC_CLIENT_ID)
    ) {
      throw new Error("Invalid OIDC audience");
    }
    if (typeof claims.exp !== "number" || claims.exp * 1000 <= Date.now()) {
      throw new Error("Expired OIDC ID token");
    }
    return claims;
  }
}

function callbackUrl() {
  return `${process.env.APP_BASE_URL ?? "http://localhost:3000"}/api/auth/callback`;
}

function randomState() {
  return Buffer.from(`${Date.now()}-${Math.random()}`).toString("base64url");
}

function roleClaims(claims: Record<string, unknown>): AppRole[] {
  const raw = claims.roles ?? claims.groups;
  const values =
    typeof raw === "string"
      ? [raw]
      : Array.isArray(raw)
        ? raw.filter((value): value is string => typeof value === "string")
        : [];
  const roles = values
    .map((value) => value.toLowerCase())
    .flatMap((value): AppRole[] => {
      if (value === "employee") return ["employee"];
      if (value === "linemanager") return ["lineManager"];
      if (value === "hr") return ["hr"];
      return [];
    });
  return roles.length > 0 ? roles : ["employee"];
}
