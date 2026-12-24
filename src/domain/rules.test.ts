import { describe, expect, it } from "vitest";
import {
  getAssessmentAreas,
  getLanguageOptions,
  getRoleBlockFields,
  getScale,
  isEducationReason,
  isLastDayOfMonth,
  validateFinalAssessmentEndDate,
  validateInterimAssessmentEndDate,
} from "./rules";

describe("F04 assessment rules", () => {
  it.each([
    [
      "End of internship",
      false,
      ["workBehaviourGeneral", "mannerOfWorking", "behaviourTowardsOthers", "qualityAndQuantity"],
      ["workBehaviourAdditional", "specialistKnowledge", "specialLanguageSkills", "salesKnowledge", "innovation", "riskBehaviour", "leadershipGeneral", "leadershipAdditional", "interpersonalSkills"],
    ],
    [
      "Employee request",
      true,
      ["leadershipGeneral", "leadershipAdditional"],
      [],
    ],
    [
      "Employee request",
      false,
      ["workBehaviourGeneral", "mannerOfWorking"],
      ["leadershipGeneral", "leadershipAdditional"],
    ],
    [
      "Programme Cedar",
      false,
      ["workBehaviourGeneral", "mannerOfWorking"],
      ["salesKnowledge", "innovation", "riskBehaviour"],
    ],
  ])(
    "applies visibility for reason %s",
    (reason, leadershipRole, included, excluded) => {
      const areas = getAssessmentAreas({
        reason,
        leadershipRole,
      });
      const ids = areas.map((area) => area.id);
      for (const id of included) {
        expect(ids).toContain(id);
      }
      for (const id of excluded) {
        expect(ids).not.toContain(id);
      }
    },
  );

  it("returns scales A, B and C from the domain table", () => {
    expect(getScale("workBehaviourGeneral")).toBe("A");
    expect(getScale("workBehaviourAdditional")).toBe("B");
    expect(getScale("specialLanguageSkills")).toBe("C");
  });

  it("recognizes documented education reasons and contract languages", () => {
    expect(isEducationReason("Programme Cedar")).toBe(true);
    expect(isEducationReason("End of Apprenticeship Echo")).toBe(true);
    expect(isEducationReason("Employee request")).toBe(false);
    expect(getLanguageOptions()).toEqual(["en", "de", "fr", "it"]);
  });

  it("applies role-block fields", () => {
    expect(
      getRoleBlockFields({
        country: "CH",
        reason: "Employee request",
        additionalCommentsRequired: true,
      }),
    ).toEqual({
      hidden: false,
      businessDivision: false,
      chHourlyPaid: true,
      chFteChanged: true,
      comments: true,
    });
    expect(
      getRoleBlockFields({
        country: "DE",
        reason: "Programme Alpha",
        additionalCommentsRequired: false,
      }).businessDivision,
    ).toBe(true);
  });
});

describe("F04 date rules", () => {
  it.each([
    ["2024-02-29", true],
    ["2023-02-28", true],
    ["2023-02-29", false],
    ["2024-04-30", true],
    ["2024-04-31", false],
  ])("validates date and month end %s", (date, monthEnd) => {
    expect(isLastDayOfMonth(date)).toBe(monthEnd);
  });

  it("checks interim date bounds and prior interim", () => {
    expect(
      validateInterimAssessmentEndDate({
        assessmentEndDate: "2026-02-28",
        today: "2026-11-24",
      }),
    ).not.toContain("moreThanNineMonthsPast");
    expect(
      validateInterimAssessmentEndDate({
        assessmentEndDate: "2026-01-31",
        today: "2026-11-24",
      }),
    ).toContain("moreThanNineMonthsPast");
    expect(
      validateInterimAssessmentEndDate({
        assessmentEndDate: "2027-02-28",
        today: "2026-11-24",
      }),
    ).toContain("moreThanTwoMonthsFuture");
    expect(
      validateInterimAssessmentEndDate({
        assessmentEndDate: "2026-06-30",
        today: "2026-11-24",
        lastInterimAssessmentEndDate: "2026-06-30",
        standardCreation: true,
      }),
    ).toContain("notAfterLastInterim");
  });

  it("requires final assessment date to equal termination date", () => {
    expect(
      validateFinalAssessmentEndDate("2026-06-30", "2026-06-30"),
    ).toEqual([]);
    expect(
      validateFinalAssessmentEndDate("2026-06-30", "2026-07-31"),
    ).toContain("mustEqualTerminationDate");
  });
});
