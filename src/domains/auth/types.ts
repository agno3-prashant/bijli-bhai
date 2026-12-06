import type {
  ElectricianAvailability,
  ElectricianVerificationStatus,
  SkillSlug,
  UserRole,
} from "@/domains/types";

export type Profile = {
  id: string;
  role: UserRole;
  full_name: string | null;
  phone: string | null;
};

export type ElectricianRecord = {
  id: string;
  user_id: string;
  display_name: string;
  phone: string | null;
  profile_photo: string | null;
  city: string;
  locality: string | null;
  latitude: number | null;
  longitude: number | null;
  service_radius_km: number;
  years_experience: number | null;
  verification_status: ElectricianVerificationStatus;
  active: boolean;
  availability_status: ElectricianAvailability;
  current_job_id: string | null;
  average_rating: number | null;
  completed_jobs_count: number;
};

export type ElectricianJob = {
  id: string;
  reference: string;
  service_slug: string;
  issue_text: string | null;
  locality: string | null;
  city: string | null;
  status: string;
  assigned_at: string | null;
  assignment_status: string;
};

export type ApplyElectricianInput = {
  display_name: string;
  phone: string;
  city: string;
  locality: string;
  service_radius_km: number;
  years_experience: number | null;
  skills: SkillSlug[];
  areas: string[];
};

export const SKILL_LABELS: Record<SkillSlug, string> = {
  "switch-socket": "Switch & Socket",
  fan: "Fan",
  light: "Light",
  "mcb-db": "MCB / DB",
  wiring: "Wiring",
  inverter: "Inverter",
  inspection: "Inspection",
  emergency: "Emergency",
  ac: "AC Electrical",
};

export const ELECTRICIAN_CITIES = ["Kanpur", "Shuklaganj", "Unnao"] as const;

export function canGoOnline(row: ElectricianRecord | null) {
  return (
    row?.verification_status === "VERIFIED" &&
    row.active === true &&
    row.availability_status !== "BUSY" &&
    !row.current_job_id
  );
}
