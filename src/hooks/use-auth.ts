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

export function useAuth() {
  const [user, setUser] = useState<AuthProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe = () => {};

    // 初回描画後に認証クライアントを読み込み、初期バンドルから外す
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

    return () => {
      cancelled = true;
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
