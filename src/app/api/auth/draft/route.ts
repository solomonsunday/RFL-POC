import { NextRequest, NextResponse } from "next/server";
import { clearDraft, readDraft, saveDraft } from "@/server/auth/draft";

export async function GET() {
  return NextResponse.json({ draft: await readDraft() });
}

export async function PUT(request: NextRequest) {
  const draft = await request.json();
  if (draft === null || typeof draft !== "object") {
    return NextResponse.json({ code: "INVALID_DRAFT" }, { status: 400 });
  }
  await saveDraft(draft);
  return NextResponse.json({ saved: true });
}

export async function DELETE() {
  await clearDraft();
  return NextResponse.json({ cleared: true });
}
