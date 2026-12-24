import type {
  Assessment,
  Case,
  RoleBlock,
  WordingVariant,
} from "@/domain/contracts";

export interface CaseHubAdapter {
  getMe(): Promise<unknown>;
  listCases(): Promise<unknown>;
  getCase(caseId: string): Promise<unknown>;
  getRoleBlocks(caseId: string): Promise<unknown>;
  saveRoleBlock(
    caseId: string,
    roleId: string,
    value: unknown,
  ): Promise<unknown>;
  getActivities(caseId: string): Promise<unknown>;
  saveActivities(caseId: string, value: unknown): Promise<unknown>;
  getAssessments(caseId: string): Promise<unknown>;
  saveAssessment(
    caseId: string,
    areaId: string,
    value: unknown,
  ): Promise<unknown>;
  getWording(
    caseId: string,
    areaId: string,
    rating: string,
  ): Promise<unknown>;
}

export interface TypedCaseHubAdapter {
  getCase(caseId: string): Promise<Case>;
  getRoleBlocks(caseId: string): Promise<RoleBlock[]>;
  saveRoleBlock(
    caseId: string,
    roleId: string,
    value: RoleBlock,
  ): Promise<RoleBlock>;
  getActivities(caseId: string): Promise<{ activities: unknown[] }>;
  saveActivities(caseId: string, value: { activities: unknown[] }): Promise<unknown>;
  getAssessments(caseId: string): Promise<Assessment[]>;
  saveAssessment(
    caseId: string,
    areaId: string,
    value: Assessment,
  ): Promise<Assessment>;
  getWording(
    caseId: string,
    areaId: string,
    rating: string,
  ): Promise<WordingVariant[]>;
}
