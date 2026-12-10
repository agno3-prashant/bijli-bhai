import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session, User } from "@supabase/supabase-js";

import type { ElectricianRecord, Profile } from "@/domains/auth/types";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import {
  isLocalMarketplace,
  loadElectrician,
  loadProfile,
  marketplaceSignOut,
  subscribeMarketplace,
} from "@/services/marketplace";
import { localElectrician, localProfile } from "@/services/marketplace/localStore";

type AuthContextValue = {
  ready: boolean;
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  electrician: ElectricianRecord | null;
  refresh: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function localSession(): Session | null {
  const profile = localProfile();
  if (!profile) return null;
  return {
    access_token: "local",
    refresh_token: "local",
    expires_in: 3600,
    token_type: "bearer",
    user: {
      id: profile.id,
      email: undefined,
      app_metadata: {},
      user_metadata: {},
      aud: "local",
      created_at: new Date().toISOString(),
    } as User,
  } as Session;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(isLocalMarketplace() || !isSupabaseConfigured);
  const [session, setSession] = useState<Session | null>(isLocalMarketplace() ? localSession() : null);
  const [profile, setProfile] = useState<Profile | null>(isLocalMarketplace() ? localProfile() : null);
  const [electrician, setElectrician] = useState<ElectricianRecord | null>(
    isLocalMarketplace() ? localElectrician() : null,
  );

  const hydrate = useCallback(async (next: Session | null) => {
    if (!next?.user) {
      setSession(null);
      setProfile(null);
      setElectrician(null);
      return;
    }
    const [nextProfile, nextElectrician] = await Promise.all([
      loadProfile(next.user.id),
      loadElectrician(next.user.id),
    ]);
    setProfile(nextProfile);
    setElectrician(nextElectrician);
    setSession(next);
  }, []);

  useEffect(() => {
    if (isLocalMarketplace()) {
      hydrate(localSession()).finally(() => setReady(true));
      return subscribeMarketplace(() => {
        hydrate(localSession());
      });
    }

    if (!isSupabaseConfigured) {
      setReady(true);
      return;
    }

    let cancelled = false;
    supabase.auth.getSession().then(({ data }) => {
      if (cancelled) return;
      hydrate(data.session).finally(() => {
        if (!cancelled) setReady(true);
      });
    }).catch(() => {
      if (!cancelled) setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      hydrate(next);
    });
    return () => {
      cancelled = true;
      data.subscription.unsubscribe();
    };
  }, [hydrate]);

  const value = useMemo<AuthContextValue>(
    () => ({
      ready,
      session,
      user: session?.user ?? null,
      profile,
      electrician,
      refresh: async () => {
        if (isLocalMarketplace()) {
          await hydrate(localSession());
          return;
        }
        if (!isSupabaseConfigured) return;
        const { data } = await supabase.auth.getSession();
        await hydrate(data.session);
      },
      signOut: async () => {
        await marketplaceSignOut();
        setProfile(null);
        setElectrician(null);
        setSession(null);
      },
    }),
    [electrician, hydrate, profile, ready, session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
