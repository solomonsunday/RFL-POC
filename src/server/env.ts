import { z } from "zod";

const serverEnvironmentSchema = z.object({
  CASEHUB_BASE_URL: z.url(),
  CASEHUB_CLIENT_ID: z.string().min(1),
  CASEHUB_CLIENT_SECRET: z.string().min(1),
  AI_GATEWAY_URL: z.url(),
  AI_GATEWAY_TOKEN: z.string().min(1),
  OIDC_ISSUER: z.url(),
  OIDC_CLIENT_ID: z.string().min(1),
  OIDC_CLIENT_SECRET: z.string().min(1),
  SESSION_SECRET: z.string().min(32),
  USE_MOCKS: z.enum(["true", "false"]).default("false"),
});

export type ServerEnvironment = z.infer<typeof serverEnvironmentSchema>;

export function validateServerEnvironment(
  input: Record<string, string | undefined>,
): ServerEnvironment {
  const environment = serverEnvironmentSchema.parse(input);

  if (
    process.env.NODE_ENV === "production" &&
    environment.USE_MOCKS === "true"
  ) {
    throw new Error("USE_MOCKS must not be enabled in production");
  }

  return environment;
}
