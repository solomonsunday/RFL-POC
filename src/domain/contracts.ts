import { z } from "zod";

export const countrySchema = z.enum(["CH", "DE"]);
export const letterTypeSchema = z.enum(["interim", "final"]);
export const roleSchema = z.enum(["employee", "lineManager", "hr"]);
export const caseStateSchema = z.enum([
  "draft",
  "validating",
  "awaiting_activities",
  "activities_review",
  "awaiting_assessment",
  "hr_review",
  "manager_draft_review",
  "employee_draft_review",
  "awaiting_signatures",
  "generating",
  "ready",
  "delivered",
  "closed",
  "cancelled",
  "exception",
]);
export const actionSchema = z.enum([
  "view",
  "saveDraft",
  "submit",
  "approve",
  "assess",
  "raiseIssue",
]);
export const areaStatusSchema = z.enum([
  "notStarted",
  "inProgress",
  "needsReview",
  "completed",
]);
export const ratingSchema = z.enum([
  "excellent",
  "good",
  "average",
  "unsatisfactory",
  "cannotBeAssessed",
  "notApplicable",
]);

export const caseSchema = z.object({
  id: z.string().min(1),
  version: z.number().int().nonnegative(),
  state: caseStateSchema,
  type: letterTypeSchema,
  country: countrySchema,
  language: z.enum(["en", "de", "fr", "it"]),
  reason: z.string(),
  assessmentEndDate: z.string().optional(),
  leadershipRole: z.boolean(),
  viewerRole: roleSchema,
  permittedActions: z.array(actionSchema),
});

export const activitySchema = z.object({
  id: z.string(),
  text: z.string(),
  source: z.enum(["suggested", "custom"]),
  order: z.number().int().nonnegative(),
});

export const roleBlockSchema = z.object({
  id: z.string(),
  jobTitle: z.string(),
  businessTitle: z.string().optional(),
  from: z.string(),
  to: z.string().optional(),
  displayUnit: z.enum(["area", "division"]),
  fte: z.number().optional(),
  fteRange: z.tuple([z.number(), z.number()]).optional(),
  activities: z.array(activitySchema),
});

export const assessmentSchema = z.object({
  areaId: z.string(),
  rating: ratingSchema.optional(),
  variantId: z.string().optional(),
  emphasis: z.array(z.string()).optional(),
  status: areaStatusSchema,
});

export const wordingVariantSchema = z.object({
  id: z.string(),
  areaId: z.string(),
  rating: ratingSchema,
  language: z.enum(["en", "de", "fr", "it"]),
  text: z.string(),
  catalogueVersion: z.string(),
});

export const apiErrorSchema = z.object({
  code: z.string(),
  messageKey: z.string(),
  fieldErrors: z.record(z.string(), z.array(z.string())).optional(),
  correlationId: z.string(),
});

export const meSchema = z.object({
  subject: z.string(),
  roles: z.array(roleSchema),
  locale: z.string(),
  featureFlags: z.record(z.string(), z.boolean()),
});

export const casesSchema = z.array(caseSchema);

export type Case = z.infer<typeof caseSchema>;
export type RoleBlock = z.infer<typeof roleBlockSchema>;
export type Activity = z.infer<typeof activitySchema>;
export type Assessment = z.infer<typeof assessmentSchema>;
export type WordingVariant = z.infer<typeof wordingVariantSchema>;
