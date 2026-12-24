import { describe, expect, it } from "vitest";

describe("F03 mock scenarios", () => {
  it("returns synthetic employee persona", async () => {
    const response = await fetch("http://localhost/api/me", {
      headers: { "x-persona": "employee" },
    });
    expect(response.ok).toBe(true);
    expect(await response.json()).toMatchObject({ subject: "employee-1" });
  });

  it("returns synthetic manager persona", async () => {
    const response = await fetch("http://localhost/api/me", {
      headers: { "x-persona": "manager" },
    });
    expect(await response.json()).toMatchObject({ subject: "manager-1" });
  });

  it("returns conflict for stale role block writes", async () => {
    const response = await fetch(
      "http://localhost/api/cases/case-1/role-blocks/role-1",
      {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ version: 2 }),
      },
    );
    expect(response.status).toBe(409);
    expect(await response.json()).toMatchObject({ code: "CONFLICT" });
  });

  it("returns wording variants for the requested area and rating", async () => {
    const response = await fetch(
      "http://localhost/api/cases/case-1/wording?areaId=quality&rating=good",
    );
    expect(await response.json()).toEqual([
      expect.objectContaining({
        areaId: "quality",
        rating: "good",
        language: "en",
      }),
    ]);
  });
});
