import { validateServerEnvironment } from "@/server/env";

export function register() {
  validateServerEnvironment(process.env);
}
