"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";

export type AuthProfile = {
  id: string;
  email: string | null;
  avatarUrl: string | null;
  displayName: string | null;
};

function toProfile(user: User | null): AuthProfile | null {
  if (!user) return null;
  const metadata = user.user_metadata ?? {};
  const avatarUrl =
    typeof metadata.avatar_url === "string"
      ? metadata.avatar_url
      : typeof metadata.picture === "string"
        ? metadata.picture
        : null;
  const displayName =
    typeof metadata.full_name === "string"
      ? metadata.full_name
      : typeof metadata.name === "string"
        ? metadata.name
        : null;

  return {
    id: user.id,
    email: user.email ?? null,
    avatarUrl,
    displayName,
  };
}

/** 保存済みセッションがあるときだけ Supabase を読む（未ログインの初回表示では読まない） */
function hasStoredAuthSession(): boolean {
  try {
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (key && key.startsWith("sb-") && key.includes("auth-token")) return true;
    }
  } catch {
    return false;
  }
  return false;
}

function scheduleIdle(task: () => void): () => void {
  const idle = window.requestIdleCallback;
  if (typeof idle === "function") {
    const id = idle(() => task(), { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(task, 1);
  return () => window.clearTimeout(id);
}

export function useAuth() {
  const [user, setUser] = useState<AuthProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe = () => {};

    // 未ログインなら SDK（約245KB）を読まず、進捗は localStorage 側で扱う
    if (!hasStoredAuthSession()) {
      setAuthReady(true);
      return;
    }

    const startAuth = () => {
      void import("@/lib/supabase/client")
        .then(({ getSupabase }) => {
          if (cancelled) return;
          const supabase = getSupabase();

          void supabase.auth.getSession().then(({ data }) => {
            if (cancelled) return;
            setUser(toProfile(data.session?.user ?? null));
            setAuthReady(true);
          });

          const {
            data: { subscription },
          } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(toProfile(session?.user ?? null));
            setAuthReady(true);
          });

          unsubscribe = () => subscription.unsubscribe();
        })
        .catch(() => {
          if (!cancelled) setAuthReady(true);
        });
    };

    // ハイドレーション直後の長時間タスクを避ける
    const cancelIdle = scheduleIdle(startAuth);

    return () => {
      cancelled = true;
      cancelIdle();
      unsubscribe();
    };
  }, []);

  async function signInWithGoogle() {
    const { getSupabase } = await import("@/lib/supabase/client");
    const redirectTo = `${window.location.origin}/auth/callback`;
    const { error } = await getSupabase().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });
    if (error) {
      throw new Error(error.message);
    }
  }

  async function signOut() {
    const { getSupabase } = await import("@/lib/supabase/client");
    const { error } = await getSupabase().auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  }

  return {
    user,
    authReady,
    signInWithGoogle,
    signOut,
  };
}
