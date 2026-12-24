import { http } from "msw";

export const handlers = [
  http.get("/api/foundation-health", () =>
    Response.json({ status: "ok" }),
  ),
];
