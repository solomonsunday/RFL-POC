import type { AppRole, AuthenticatedSession, CaseAction } from "./types";

export interface AuthorizableCase {
  id: string;
  ownerSubject: string;
  assignedManagerSubject?: string;
  state: string;
}

export function permittedActions(
  session: AuthenticatedSession,
  caseRecord: AuthorizableCase,
): CaseAction[] {
  const role = session.roles;
  const isOwner = caseRecord.ownerSubject === session.subject;
  const isManager =
    role.includes("lineManager") &&
    caseRecord.assignedManagerSubject === session.subject;
  const isHr = role.includes("hr");
  const actions: CaseAction[] = [];

  if (isOwner || isManager || isHr) actions.push("view");
  if (isOwner) actions.push("saveDraft", "submit");
  if (isManager) actions.push("saveDraft", "assess", "approve", "raiseIssue");
  if (isHr) actions.push("saveDraft", "submit", "approve", "raiseIssue");
  return [...new Set(actions)];
}

export function canAccessCase(
  session: AuthenticatedSession,
  caseRecord: AuthorizableCase,
): boolean {
  return (
    session.caseIds.includes(caseRecord.id) ||
    caseRecord.ownerSubject === session.subject ||
    caseRecord.assignedManagerSubject === session.subject ||
    session.roles.includes("hr")
  );
}

export function canPerformAction(
  session: AuthenticatedSession,
  caseRecord: AuthorizableCase,
  action: CaseAction,
): boolean {
  return (
    canAccessCase(session, caseRecord) &&
    permittedActions(session, caseRecord).includes(action)
  );
}

export function roleFromClaims(claims: Record<string, unknown>): AppRole[] {
  const raw: unknown[] =
    typeof claims.roles === "string"
      ? [claims.roles]
      : Array.isArray(claims.roles)
        ? claims.roles
        : [];
  const roles = raw.filter(
    (role): role is AppRole =>
      typeof role === "string" &&
      (role === "employee" || role === "lineManager" || role === "hr"),
  );
  return roles.length > 0 ? roles : ["employee"];
}
