import { NextRequest, NextResponse } from "next/server";
import { canAccessCase, permittedActions } from "@/server/auth/authorization";
import { getSession } from "@/server/auth/session";

const cases = [
  {
    id: "case-1",
    ownerSubject: "employee-1",
    assignedManagerSubject: "manager-1",
    state: "draft",
  },
];

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ caseId: string }> },
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ code: "UNAUTHENTICATED" }, { status: 401 });
  }
  const { caseId } = await context.params;
  const caseRecord = cases.find((item) => item.id === caseId);
  if (!caseRecord || !canAccessCase(session, caseRecord)) {
    return NextResponse.json({ code: "FORBIDDEN" }, { status: 403 });
  }
  return NextResponse.json({
    id: caseRecord.id,
    permittedActions: permittedActions(session, caseRecord),
  });
}
