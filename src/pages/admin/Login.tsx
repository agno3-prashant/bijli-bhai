import { Navigate } from "react-router-dom";

import { RoleLogin } from "@/components/auth/RoleLogin";
import { PortalShell } from "@/components/electrician/PortalShell";
import { useAuth } from "@/lib/auth";

export default function AdminLogin() {
  const { ready, session, profile } = useAuth();
  if (!ready || (session && !profile)) return null;
  if (session && profile?.role === "admin") return <Navigate to="/admin" replace />;
  if (session) return <Navigate to="/account" replace />;

  return (
    <PortalShell title="Admin login" audience="admin">
      <RoleLogin
        role="admin"
        title="Admin / dispatch login"
        subtitle="Operations console. Admin role SQL se milta hai — client se self-promote nahi."
      />
    </PortalShell>
  );
}
