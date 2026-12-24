import { HttpResponse, http } from "msw";

const employees = {
  employee: {
    subject: "employee-1",
    roles: ["employee"],
    locale: "en",
    featureFlags: { chat: true },
  },
  manager: {
    subject: "manager-1",
    roles: ["lineManager"],
    locale: "en",
    featureFlags: { chat: true },
  },
  hr: {
    subject: "hr-1",
    roles: ["hr"],
    locale: "en",
    featureFlags: { chat: true },
  },
} as const;

const baseCase = {
  id: "case-1",
  version: 1,
  state: "draft",
  type: "interim",
  country: "CH",
  language: "en",
  reason: "Employment reference",
  leadershipRole: false,
  viewerRole: "employee",
  permittedActions: ["view", "saveDraft", "submit"],
};

const roleBlocks = [
  {
    id: "role-1",
    jobTitle: "Analyst",
    businessTitle: "Reference Analyst",
    from: "2024-01-01",
    displayUnit: "area",
    activities: [
      {
        id: "activity-1",
        text: "Prepared reference-letter content.",
        source: "suggested",
        order: 0,
      },
    ],
  },
];

function persona(request: Request) {
  const value = request.headers.get("x-persona");
  return value === "manager" || value === "hr" ? value : "employee";
}

export const handlers = [
  http.get("*/api/foundation-health", () =>
    HttpResponse.json({ status: "ok" }),
  ),
  http.get("*/api/me", ({ request }) =>
    HttpResponse.json(employees[persona(request)]),
  ),
  http.get("*/api/cases", () => HttpResponse.json([baseCase])),
  http.get("*/api/cases/:caseId", ({ params }) =>
    HttpResponse.json({ ...baseCase, id: String(params.caseId) }),
  ),
  http.get("*/api/cases/:caseId/role-blocks", () =>
    HttpResponse.json(roleBlocks),
  ),
  http.put(
    "*/api/cases/:caseId/role-blocks/:roleId",
    async ({ request }) => {
      const body = (await request.json()) as {
        version?: number;
      };
      if (body.version !== 1) {
        return HttpResponse.json(
          {
            code: "CONFLICT",
            messageKey: "case.conflict",
            correlationId: "mock-conflict",
          },
          { status: 409 },
        );
      }
      return HttpResponse.json(roleBlocks[0]);
    },
  ),
  http.get("*/api/cases/:caseId/activities", () =>
    HttpResponse.json({
      activities: roleBlocks[0]?.activities ?? [],
      version: 1,
    }),
  ),
  http.put("*/api/cases/:caseId/activities", async ({ request }) => {
    const body = (await request.json()) as { version?: number };
    if (body.version !== 1) {
      return HttpResponse.json(
        {
          code: "CONFLICT",
          messageKey: "case.conflict",
          correlationId: "mock-conflict",
        },
        { status: 409 },
      );
    }
    return HttpResponse.json(body);
  }),
  http.get("*/api/cases/:caseId/assessments", () =>
    HttpResponse.json([
      { areaId: "quality", rating: "good", status: "needsReview" },
    ]),
  ),
  http.put(
    "*/api/cases/:caseId/assessments/:areaId",
    async ({ request }) => HttpResponse.json(await request.json()),
  ),
  http.get("*/api/cases/:caseId/wording", ({ request }) => {
    const url = new URL(request.url);
    const areaId = url.searchParams.get("areaId") ?? "quality";
    const rating = url.searchParams.get("rating") ?? "good";
    return HttpResponse.json([
      {
        id: "variant-1",
        areaId,
        rating,
        language: "en",
        text: "The employee consistently delivered reliable work.",
        catalogueVersion: "1",
      },
    ]);
  }),
];
