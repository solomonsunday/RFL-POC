export type AuthAuditEvent =
  | "auth.signIn"
  | "auth.signOut"
  | "auth.denied"
  | "auth.sessionExpired";

export function auditAuthEvent(
  event: AuthAuditEvent,
  metadata: Record<string, string>,
) {
  console.info("auth_event", { event, ...metadata });
}
