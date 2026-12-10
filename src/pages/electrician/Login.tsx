import { Navigate } from "react-router-dom";

import { RoleLogin } from "@/components/auth/RoleLogin";
import { PortalShell } from "@/components/electrician/PortalShell";
import { useAuth } from "@/lib/auth";

export default function ElectricianLogin() {
  const { ready, session, electrician, profile } = useAuth();
  if (!ready || (session && !profile)) return null;
  if (session && electrician) return <Navigate to="/electrician" replace />;
  if (session && profile?.role === "admin") return <Navigate to="/admin" replace />;
  if (session) return <Navigate to="/electrician/apply" replace />;

  return (
    <PortalShell title="Electrician login" audience="electrician">
      <RoleLogin
        role="electrician"
        title="Electrician login"
        subtitle="Go Online / jobs yahan se. Public Call aur WhatsApp customer ke liye waise ke waise rehte hain."
      />
    </PortalShell>
  );
}
