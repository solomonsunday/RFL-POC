import { describe, expect, it } from "vitest";
import {
  canAccessCase,
  canPerformAction,
  permittedActions,
  roleFromClaims,
} from "./authorization";
import type { AuthenticatedSession } from "./types";

const employeeSession: AuthenticatedSession = {
  subject: "employee-1",
  roles: ["employee"],
  caseIds: ["case-1"],
  expiresAt: Date.now() + 60_000,
};

const ownedCase = {
  id: "case-1",
  ownerSubject: "employee-1",
  assignedManagerSubject: "manager-1",
  state: "draft",
};

describe("case authorisation", () => {
  it("allows an owner to view, save and submit", () => {
    expect(permittedActions(employeeSession, ownedCase)).toEqual([
      "view",
      "saveDraft",
      "submit",
    ]);
  });

  it("returns forbidden access for an unrelated case", () => {
    expect(
      canAccessCase(employeeSession, {
        ...ownedCase,
        id: "case-2",
        ownerSubject: "employee-2",
      }),
    ).toBe(false);
  });

  it("does not let an employee perform manager assessment", () => {
    expect(canPerformAction(employeeSession, ownedCase, "assess")).toBe(false);
  });

  it("allows an assigned manager to assess", () => {
    const session: AuthenticatedSession = {
      subject: "manager-1",
      roles: ["lineManager"],
      caseIds: ["case-1"],
      expiresAt: Date.now() + 60_000,
    };
    expect(canPerformAction(session, ownedCase, "assess")).toBe(true);
  });

  it("maps supported claim roles and defaults to employee", () => {
    expect(roleFromClaims({ roles: ["lineManager", "unknown"] })).toEqual([
      "lineManager",
    ]);
    expect(roleFromClaims({ roles: ["unknown"] })).toEqual(["employee"]);
  });
});
