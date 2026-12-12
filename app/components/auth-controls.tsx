"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

type SessionUser = {
  name: string;
  email: string;
};

export function AuthControls({ user }: { user: SessionUser | null }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSignIn() {
    setPending(true);
    setError(null);
    const { error: signInError } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
    if (signInError) {
      setError(signInError.message ?? "ログインに失敗しました");
      setPending(false);
    }
  }

  async function handleSignOut() {
    setPending(true);
    setError(null);
    const { error: signOutError } = await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.refresh();
        },
      },
    });
    if (signOutError) {
      setError(signOutError.message ?? "ログアウトに失敗しました");
    }
    setPending(false);
  }

  return (
    <div>
      {error && <p role="alert">{error}</p>}
      {user ? (
        <div>
          <p>ログイン中</p>
          <dl>
            <dt>名前</dt>
            <dd>{user.name}</dd>
            <dt>メール</dt>
            <dd>{user.email}</dd>
          </dl>
          <button type="button" onClick={handleSignOut} disabled={pending}>
            {pending ? "処理中..." : "ログアウト"}
          </button>
        </div>
      ) : (
        <div>
          <p>未ログイン</p>
          <button type="button" onClick={handleSignIn} disabled={pending}>
            {pending ? "処理中..." : "Google でログイン"}
          </button>
        </div>
      )}
    </div>
  );
}
