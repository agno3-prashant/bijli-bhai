import { useEffect, type ReactNode } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";

import { Logo } from "@/components/brand/Logo";
import { Notices } from "@/components/portal/Notices";
import { useAuth } from "@/lib/auth";
import { CALL_HREF, DEFAULT_WHATSAPP_HREF } from "@/lib/contact";
import { isLocalMarketplace } from "@/services/marketplace";

function usePortalTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    const robots = document.querySelector('meta[name="robots"]');
    const previousRobots = robots?.getAttribute("content") ?? "";
    document.title = `${title} | BijliBhai`;
    robots?.setAttribute("content", "noindex,nofollow");
    return () => {
      document.title = previous;
      robots?.setAttribute("content", previousRobots);
    };
  }, [title]);
}

const LOGIN_PATHS = ["/electrician/login", "/admin/login", "/account/login"];

export function PortalShell({
  title,
  audience = "electrician",
  children,
}: {
  title: string;
  audience?: "electrician" | "admin" | "customer";
  children: ReactNode;
}) {
  const { ready, session, electrician, profile, signOut } = useAuth();
  const location = useLocation();
  usePortalTitle(title);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-mist text-sm text-navy-600">
        Portal load ho raha hai…
      </div>
    );
  }

  const path = location.pathname;
  const isLogin = LOGIN_PATHS.some((item) => path.startsWith(item));

  if (!session && !isLogin) {
    const next =
      audience === "admin"
        ? "/admin/login"
        : audience === "customer"
          ? "/account/login"
          : "/electrician/login";
    return <Navigate to={next} replace />;
  }

  if (session && audience === "electrician" && !electrician && path === "/electrician") {
    return <Navigate to="/electrician/apply" replace />;
  }

  if (session && audience === "admin" && profile?.role !== "admin" && !isLogin) {
    return <Navigate to="/account" replace />;
  }

  return (
    <div className="min-h-screen bg-mist text-ink">
      <header className="bg-navy-950 text-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4">
          <Logo variant="light" />
          <div className="flex items-center gap-2 text-sm">
            {session ? (
              <>
                {isLogin ? null : <Notices />}
                {profile?.role === "customer" ? (
                  <Link to="/account" className="rounded-lg px-2 py-1 text-white/80 hover:bg-white/10">
                    My bookings
                  </Link>
                ) : null}
                {profile?.role === "admin" ? (
                  <Link to="/admin" className="rounded-lg px-2 py-1 text-white/80 hover:bg-white/10">
                    Admin
                  </Link>
                ) : null}
                {electrician ? (
                  <Link to="/electrician" className="rounded-lg px-2 py-1 text-white/80 hover:bg-white/10">
                    Dashboard
                  </Link>
                ) : null}
                <button
                  type="button"
                  onClick={() => signOut()}
                  className="rounded-lg px-2 py-1 text-white/80 hover:bg-white/10"
                >
                  Sign out
                </button>
              </>
            ) : null}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      {isLocalMarketplace() ? (
        <p className="mx-auto max-w-5xl px-4 text-xs text-navy-500">
          Local demo mode — Supabase nahi mila. Production par real auth use hoga.
        </p>
      ) : null}
      <footer className="mx-auto max-w-5xl px-4 pb-10 text-sm text-navy-600">
        Support:{" "}
        <a className="font-semibold text-navy-800" href={CALL_HREF}>
          Call
        </a>
        {" · "}
        <a
          className="font-semibold text-navy-800"
          href={DEFAULT_WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        {" · "}
        <Link to="/" className="font-semibold text-navy-800">
          Public site
        </Link>
      </footer>
    </div>
  );
}
