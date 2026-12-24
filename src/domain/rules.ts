export type Scale = "A" | "B" | "C";

export type AssessmentAreaId =
  | "workBehaviourGeneral"
  | "workBehaviourAdditional"
  | "mannerOfWorking"
  | "specialistKnowledge"
  | "specialLanguageSkills"
  | "salesKnowledge"
  | "innovation"
  | "riskBehaviour"
  | "leadershipGeneral"
  | "leadershipAdditional"
  | "interpersonalSkills"
  | "behaviourTowardsOthers"
  | "qualityAndQuantity";

export type Language = "en" | "de" | "fr" | "it";

export interface AssessmentContext {
  reason: string;
  leadershipRole: boolean;
}

export interface AssessmentArea {
  id: AssessmentAreaId;
  scale: Scale;
  calculated?: boolean;
}

const scales: Record<AssessmentAreaId, Scale> = {
  workBehaviourGeneral: "A",
  workBehaviourAdditional: "B",
  mannerOfWorking: "A",
  specialistKnowledge: "A",
  specialLanguageSkills: "C",
  salesKnowledge: "B",
  innovation: "B",
  riskBehaviour: "B",
  leadershipGeneral: "A",
  leadershipAdditional: "B",
  interpersonalSkills: "A",
  behaviourTowardsOthers: "A",
  qualityAndQuantity: "A",
};

export function isEducationReason(reason: string): boolean {
  return (
    /^End of (?:Programme Cedar|Apprenticeship (?:Delta|Echo))(?:$|\s)/.test(
      reason,
    ) ||
    /^(?:Programme Cedar|Apprenticeship (?:Delta|Echo))(?:$|\s)/.test(reason)
  );
}

export function getAssessmentAreas(
  context: AssessmentContext,
): readonly AssessmentArea[] {
  const internship = context.reason === "End of internship";
  const education = isEducationReason(context.reason);
  const ids: readonly AssessmentAreaId[] = [
    "workBehaviourGeneral",
    "workBehaviourAdditional",
    "mannerOfWorking",
    "specialistKnowledge",
    "specialLanguageSkills",
    "salesKnowledge",
    "innovation",
    "riskBehaviour",
    "leadershipGeneral",
    "leadershipAdditional",
    "interpersonalSkills",
    "behaviourTowardsOthers",
    "qualityAndQuantity",
  ];

  return ids
    .filter((id) => {
      if (id === "workBehaviourAdditional" && internship) return false;
      if (
        (id === "specialistKnowledge" ||
          id === "specialLanguageSkills" ||
          id === "interpersonalSkills") &&
        internship
      )
        return false;
      if (
        (id === "salesKnowledge" || id === "innovation" || id === "riskBehaviour") &&
        (internship || education)
      )
        return false;
      if (
        (id === "leadershipGeneral" || id === "leadershipAdditional") &&
        (internship || !context.leadershipRole)
      )
        return false;
      return true;
    })
    .map((id) => ({
      id,
      scale: scales[id],
      ...(id === "qualityAndQuantity" ? { calculated: true } : {}),
    }));
}

export function getScale(areaId: AssessmentAreaId): Scale {
  return scales[areaId];
}

export function getLanguageOptions(): readonly Language[] {
  return ["en", "de", "fr", "it"];
}

export interface RoleBlockFieldContext {
  country: "CH" | "DE";
  reason: string;
  additionalCommentsRequired: boolean;
}

export interface RoleBlockFields {
  hidden: boolean;
  businessDivision: boolean;
  chHourlyPaid: boolean;
  chFteChanged: boolean;
  comments: boolean;
}

export function getRoleBlockFields(
  context: RoleBlockFieldContext,
): RoleBlockFields {
  const division =
    context.country === "DE" &&
    (context.reason === "Programme Alpha" ||
      context.reason === "End of Programme Alpha");
  return {
    hidden: isEducationReason(context.reason),
    businessDivision: division,
    chHourlyPaid: context.country === "CH",
    chFteChanged: context.country === "CH",
    comments: context.additionalCommentsRequired,
  };
}

export interface ParsedDate {
  year: number;
  month: number;
  day: number;
}

export function parseDateOnly(value: string): ParsedDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1) return null;
  if (day > daysInMonth(year, month)) return null;
  return { year, month, day };
}

export function isLastDayOfMonth(value: string): boolean {
  const date = parseDateOnly(value);
  return date !== null && date.day === daysInMonth(date.year, date.month);
}

function isLeapYear(year: number): boolean {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  if ([4, 6, 9, 11].includes(month)) return 30;
  return 31;
}

function compareDate(left: string, right: string): number {
  if (!parseDateOnly(left) || !parseDateOnly(right)) {
    return left.localeCompare(right);
  }
  return left.localeCompare(right);
}

function shiftMonths(value: string, months: number): string | null {
  const date = parseDateOnly(value);
  if (!date) return null;
  const absoluteMonth = date.year * 12 + (date.month - 1) + months;
  const year = Math.floor(absoluteMonth / 12);
  const month = ((absoluteMonth % 12) + 12) % 12 + 1;
  const day = Math.min(date.day, daysInMonth(year, month));
  return `${year.toString().padStart(4, "0")}-${month
    .toString()
    .padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
}

export interface InterimDateContext {
  assessmentEndDate: string;
  today: string;
  lastInterimAssessmentEndDate?: string;
  standardCreation?: boolean;
}

export function validateInterimAssessmentEndDate(
  context: InterimDateContext,
): readonly string[] {
  const errors: string[] = [];
  const date = parseDateOnly(context.assessmentEndDate);
  if (!date) {
    errors.push("invalidDate");
    return errors;
  }
  if (!isLastDayOfMonth(context.assessmentEndDate)) {
    errors.push("mustBeLastDayOfMonth");
  }

  const earliest = shiftMonths(context.today, -9);
  const latest = shiftMonths(context.today, 2);
  if (!earliest || !latest) {
    errors.push("invalidToday");
    return errors;
  }
  if (compareDate(context.assessmentEndDate, earliest) < 0) {
    errors.push("moreThanNineMonthsPast");
  }
  if (compareDate(context.assessmentEndDate, latest) > 0) {
    errors.push("moreThanTwoMonthsFuture");
  }

  if (
    context.standardCreation &&
    context.lastInterimAssessmentEndDate &&
    compareDate(
      context.assessmentEndDate,
      context.lastInterimAssessmentEndDate,
    ) <= 0
  ) {
    errors.push("notAfterLastInterim");
  }
  return errors;
}

export function validateFinalAssessmentEndDate(
  assessmentEndDate: string,
  terminationDate: string,
): readonly string[] {
  if (
    !parseDateOnly(assessmentEndDate) ||
    !parseDateOnly(terminationDate)
  ) {
    return ["invalidDate"];
  }
  return assessmentEndDate === terminationDate ? [] : ["mustEqualTerminationDate"];
}
