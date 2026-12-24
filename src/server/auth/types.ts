export type AppRole = "employee" | "lineManager" | "hr";

export type CaseAction =
  | "view"
  | "saveDraft"
  | "submit"
  | "approve"
  | "assess"
  | "raiseIssue";

export interface AuthenticatedSession {
  subject: string;
  roles: AppRole[];
  caseIds: string[];
  expiresAt: number;
}
