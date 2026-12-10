import { Navigate } from "react-router-dom";

import { RoleLogin } from "@/components/auth/RoleLogin";
import { PortalShell } from "@/components/electrician/PortalShell";
import { useAuth } from "@/lib/auth";

export default function CustomerLogin() {
  const { ready, session, profile } = useAuth();
  if (!ready || (session && !profile)) return null;
  if (session && profile?.role === "admin") return <Navigate to="/admin" replace />;
  if (session && profile?.role === "electrician") return <Navigate to="/electrician" replace />;
  if (session) return <Navigate to="/account" replace />;

  return (
    <PortalShell title="Customer login" audience="customer">
      <RoleLogin
        role="customer"
        title="Customer login"
        subtitle="Apni bookings yahan se dekho. Bina login bhi book ho sakti hai — Call / WhatsApp fallback rehta hai."
      />
    </PortalShell>
  );
}
