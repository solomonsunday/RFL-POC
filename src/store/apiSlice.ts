import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { z } from "zod";
import {
  type Assessment,
  type RoleBlock,
  type WordingVariant,
  assessmentSchema,
  caseSchema,
  casesSchema,
  meSchema,
  roleBlockSchema,
  wordingVariantSchema,
} from "@/domain/contracts";

const idSchema = z.string().min(1);
const activitiesSchema = z.object({
  activities: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
      source: z.enum(["suggested", "custom"]),
      order: z.number().int().nonnegative(),
    }),
  ),
  version: z.number().int().nonnegative(),
});

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "/" }),
  tagTypes: ["Case", "RoleBlock", "Activities", "Assessments", "Wording"],
  endpoints: (builder) => ({
    getMe: builder.query<z.infer<typeof meSchema>, void>({
      query: () => {
        z.void().parse(undefined);
        return "/api/me";
      },
      transformResponse: (response: unknown) => meSchema.parse(response),
      providesTags: ["Case"],
    }),
    listCases: builder.query<z.infer<typeof casesSchema>, void>({
      query: () => {
        z.void().parse(undefined);
        return "/api/cases";
      },
      transformResponse: (response: unknown) => casesSchema.parse(response),
      providesTags: ["Case"],
    }),
    getCase: builder.query<z.infer<typeof caseSchema>, string>({
      query: (caseId) => `/api/cases/${idSchema.parse(caseId)}`,
      transformResponse: (response: unknown) => caseSchema.parse(response),
      providesTags: (_result, _error, caseId) => [{ type: "Case", id: caseId }],
    }),
    getRoleBlocks: builder.query<RoleBlock[], string>({
      query: (caseId) =>
        `/api/cases/${idSchema.parse(caseId)}/role-blocks`,
      transformResponse: (response: unknown) =>
        z.array(roleBlockSchema).parse(response),
      providesTags: (_result, _error, caseId) => [
        { type: "RoleBlock", id: caseId },
      ],
    }),
    saveRoleBlock: builder.mutation<
      z.infer<typeof roleBlockSchema>,
      { caseId: string; roleId: string; value: unknown; version: number }
    >({
      query: ({ caseId, roleId, value, version }) => ({
        url: `/api/cases/${idSchema.parse(caseId)}/role-blocks/${idSchema.parse(roleId)}`,
        method: "PUT",
        body: roleBlockSchema.and(z.object({ version: z.number().int() })).parse({
          ...(roleBlockSchema.parse(value) as object),
          version,
        }),
      }),
      transformResponse: (response: unknown) => roleBlockSchema.parse(response),
      invalidatesTags: (_result, _error, { caseId }) => [
        { type: "RoleBlock", id: caseId },
      ],
    }),
    getActivities: builder.query<
      z.infer<typeof activitiesSchema>,
      string
    >({
      query: (caseId) => `/api/cases/${idSchema.parse(caseId)}/activities`,
      transformResponse: (response: unknown) => activitiesSchema.parse(response),
      providesTags: (_result, _error, caseId) => [
        { type: "Activities", id: caseId },
      ],
    }),
    saveActivities: builder.mutation<
      z.infer<typeof activitiesSchema>,
      { caseId: string; value: unknown }
    >({
      query: ({ caseId, value }) => ({
        url: `/api/cases/${idSchema.parse(caseId)}/activities`,
        method: "PUT",
        body: activitiesSchema.parse(value),
      }),
      transformResponse: (response: unknown) => activitiesSchema.parse(response),
      invalidatesTags: (_result, _error, { caseId }) => [
        { type: "Activities", id: caseId },
      ],
    }),
    getAssessments: builder.query<Assessment[], string>({
      query: (caseId) => `/api/cases/${idSchema.parse(caseId)}/assessments`,
      transformResponse: (response: unknown) =>
        z.array(assessmentSchema).parse(response),
      providesTags: (_result, _error, caseId) => [
        { type: "Assessments", id: caseId },
      ],
    }),
    saveAssessment: builder.mutation<
      z.infer<typeof assessmentSchema>,
      { caseId: string; areaId: string; value: unknown }
    >({
      query: ({ caseId, areaId, value }) => ({
        url: `/api/cases/${idSchema.parse(caseId)}/assessments/${idSchema.parse(areaId)}`,
        method: "PUT",
        body: assessmentSchema.parse(value),
      }),
      transformResponse: (response: unknown) =>
        assessmentSchema.parse(response),
      invalidatesTags: (_result, _error, { caseId }) => [
        { type: "Assessments", id: caseId },
      ],
    }),
    getWording: builder.query<
      WordingVariant[],
      { caseId: string; areaId: string; rating: string }
    >({
      query: ({ caseId, areaId, rating }) => ({
        url: `/api/cases/${idSchema.parse(caseId)}/wording`,
        params: {
          areaId: idSchema.parse(areaId),
          rating: z.enum([
            "excellent",
            "good",
            "average",
            "unsatisfactory",
            "cannotBeAssessed",
            "notApplicable",
          ]).parse(rating),
        },
      }),
      transformResponse: (response: unknown) =>
        z.array(wordingVariantSchema).parse(response),
      providesTags: (_result, _error, arg) => [
        { type: "Wording", id: `${arg.caseId}:${arg.areaId}:${arg.rating}` },
      ],
    }),
  }),
});
