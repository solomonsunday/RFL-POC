import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { z } from "zod";
import type { AuthenticatedSession } from "./types";

const sessionSchema = z.object({
  subject: z.string().min(1),
  roles: z.array(z.enum(["employee", "lineManager", "hr"])),
  caseIds: z.array(z.string()),
  expiresAt: z.number(),
});

const COOKIE_NAME = "rfl_session";

function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value) throw new Error("SESSION_SECRET is required");
  return value;
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

export function serializeSessionCookie(session: AuthenticatedSession) {
  const parsed = sessionSchema.parse(session);
  const payload = Buffer.from(JSON.stringify(parsed)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export async function createSessionCookie(session: AuthenticatedSession) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, serializeSessionCookie(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(session.expiresAt),
  });
}

export async function getSession(): Promise<AuthenticatedSession | null> {
  await io();
  const cookieStore = await cookies();
  const value = cookieStore.get(COOKIE_NAME)?.value;
  if (!value) return null;
  const dot = value.lastIndexOf(".");
  if (dot < 0) return null;
  const payload = value.slice(0, dot);
  const signature = value.slice(dot + 1);
  const expected = sign(payload);
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (
    actualBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(actualBuffer, expectedBuffer)
  ) {
    return null;
  }
  try {
    const parsed = sessionSchema.safeParse(
      JSON.parse(Buffer.from(payload, "base64url").toString("utf8")),
    );
    if (!parsed.success) return null;
    if (parsed.data.expiresAt <= Date?.now()) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export { COOKIE_NAME };
