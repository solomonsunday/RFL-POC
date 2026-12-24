import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AppShell } from "../features/shell/app-shell";
import { getSession } from "@/server/auth/session";
import messages from "../messages/en.json";

export const instant = false;

export default function Home() {
  return (
    <Suspense fallback={<div role="status">{messages.shell.loading}</div>}>
      <AuthenticatedHome />
    </Suspense>
  );
}

async function AuthenticatedHome() {
  const session = await getSession();
  if (!session) redirect("/api/auth/login");
  return <AppShell />;
}
