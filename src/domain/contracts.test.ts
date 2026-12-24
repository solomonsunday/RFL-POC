import { describe, expect, it } from "vitest";
import {
  apiErrorSchema,
  caseSchema,
  meSchema,
  roleBlockSchema,
} from "./contracts";

describe("F03 domain contracts", () => {
  it("accepts and infers a valid case", () => {
    expect(
      caseSchema.parse({
        id: "case-1",
        version: 1,
        state: "draft",
        type: "interim",
        country: "CH",
        language: "en",
        reason: "Employment reference",
        leadershipRole: false,
        viewerRole: "employee",
        permittedActions: ["view", "saveDraft"],
      }).id,
    ).toBe("case-1");
  });

  it("rejects invalid case values", () => {
    expect(() =>
      caseSchema.parse({
        id: "",
        version: -1,
        state: "unknown",
        type: "interim",
        country: "CH",
        language: "en",
        reason: "",
        leadershipRole: false,
        viewerRole: "employee",
        permittedActions: [],
      }),
    ).toThrow();
  });

  it("accepts role blocks and rejects missing fields", () => {
    expect(
      roleBlockSchema.parse({
        id: "role-1",
        jobTitle: "Analyst",
        from: "2024-01-01",
        displayUnit: "area",
        activities: [],
      }).jobTitle,
    ).toBe("Analyst");
    expect(() =>
      roleBlockSchema.parse({
        id: "role-1",
        from: "2024-01-01",
        displayUnit: "area",
        activities: [],
      }),
    ).toThrow();
  });

  it("validates personas and standard API errors", () => {
    expect(
      meSchema.parse({
        subject: "employee-1",
        roles: ["employee"],
        locale: "en",
        featureFlags: { chat: true },
      }).subject,
    ).toBe("employee-1");
    expect(
      apiErrorSchema.parse({
        code: "CONFLICT",
        messageKey: "case.conflict",
        correlationId: "test",
      }).code,
    ).toBe("CONFLICT");
  });
});
