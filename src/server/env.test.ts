import { afterEach, describe, expect, it, vi } from "vitest";
import { validateServerEnvironment } from "./env";

const validEnvironment = {
  CASEHUB_BASE_URL: "https://casehub.example",
  CASEHUB_CLIENT_ID: "client-id",
  CASEHUB_CLIENT_SECRET: "client-secret",
  AI_GATEWAY_URL: "https://ai.example",
  AI_GATEWAY_TOKEN: "gateway-token",
  OIDC_ISSUER: "https://oidc.example",
  OIDC_CLIENT_ID: "oidc-client",
  OIDC_CLIENT_SECRET: "oidc-secret",
  SESSION_SECRET: "12345678901234567890123456789012",
  USE_MOCKS: "true",
};

describe("validateServerEnvironment", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("accepts a complete environment", () => {
    expect(validateServerEnvironment(validEnvironment).USE_MOCKS).toBe(
      "true",
    );
  });

  it("rejects missing required values", () => {
    expect(() =>
      validateServerEnvironment({ ...validEnvironment, SESSION_SECRET: "" }),
    ).toThrow();
  });

  it("rejects mock mode in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(() => validateServerEnvironment(validEnvironment)).toThrow(
      "USE_MOCKS must not be enabled in production",
    );
  });
});
