import { Suspense } from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { AuthControls } from "@/app/components/auth-controls";

async function AuthStatus() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session
    ? { name: session.user.name, email: session.user.email }
    : null;

  return <AuthControls user={user} />;
}

export default function Home() {
  return (
    <main>
      <h1>ログイン</h1>
      <Suspense fallback={<p>読み込み中...</p>}>
        <AuthStatus />
      </Suspense>
    </main>
  );
}
