import type { ElectricianAvailability } from "@/domains/types";
import type {
  ApplyElectricianInput,
  ElectricianJob,
  ElectricianRecord,
} from "@/domains/auth/types";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import {
  adminSetElectrician,
  applyElectrician,
  fetchAreas,
  fetchSkills,
  isLocalMarketplace,
  listElectricians,
  loadElectrician,
  loadProfile,
  marketplaceSignIn,
  marketplaceSignUp,
  saveAreas,
  saveSkills,
  setAvailability as setMarketplaceAvailability,
  updateOwnProfile,
} from "@/services/marketplace";
import { localListAssignedJobs } from "@/services/marketplace/localStore";
import { isPhoneOtpEnabled } from "@/services/marketplace/otp";

export { isPhoneOtpEnabled };
export { loadProfile as fetchProfile, loadElectrician as fetchElectricianForUser };

export async function requestPhoneOtp(phone: string) {
  if (isLocalMarketplace() || !isPhoneOtpEnabled()) {
    throw new Error("Phone OTP provider ready nahi hai. Email se login karein.");
  }
  const { error } = await supabase.auth.signInWithOtp({ phone });
  if (error) throw new Error(error.message);
}

export async function signInWithEmail(email: string, password: string) {
  await marketplaceSignIn(email, password);
}

export async function signUpWithEmail(input: {
  email: string;
  password: string;
  full_name: string;
  phone: string;
}) {
  await marketplaceSignUp(input);
}

export async function fetchElectricianSkills(electricianId: string) {
  return fetchSkills(electricianId);
}

export async function fetchElectricianAreas(electricianId: string) {
  return fetchAreas(electricianId);
}

export async function applyAsElectrician(input: ApplyElectricianInput) {
  await applyElectrician(input);
}

export async function setAvailability(
  status: Extract<ElectricianAvailability, "ONLINE" | "OFFLINE" | "PAUSED">,
) {
  await setMarketplaceAvailability(status);
}

export async function updateOwnElectricianProfile(
  electricianId: string,
  patch: Partial<
    Pick<ElectricianRecord, "display_name" | "city" | "locality" | "service_radius_km" | "years_experience" | "phone">
  >,
) {
  await updateOwnProfile(electricianId, patch);
}

export async function replaceSkills(electricianId: string, skills: string[]) {
  await saveSkills(electricianId, skills as ApplyElectricianInput["skills"]);
}

export async function replaceAreas(electricianId: string, areas: string[]) {
  await saveAreas(electricianId, areas);
}

export async function listElectricianJobs(electricianId: string): Promise<ElectricianJob[]> {
  if (isLocalMarketplace()) return localListAssignedJobs();
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase
    .from("booking_assignments")
    .select("status, assigned_at, bookings(id, reference, service_slug, issue_text, locality, city, status)")
    .eq("electrician_id", electricianId)
    .order("assigned_at", { ascending: false })
    .limit(20);
  if (error || !data) return [];
  return data.flatMap((row) => {
    const booking = Array.isArray(row.bookings) ? row.bookings[0] : row.bookings;
    if (!booking) return [];
    return [
      {
        id: booking.id,
        reference: booking.reference,
        service_slug: booking.service_slug,
        issue_text: booking.issue_text,
        locality: booking.locality,
        city: booking.city,
        status: booking.status,
        assigned_at: row.assigned_at,
        assignment_status: row.status,
      },
    ];
  });
}

export async function listElectriciansForAdmin(): Promise<ElectricianRecord[]> {
  return listElectricians();
}

export async function adminSetElectricianStatus(
  electricianId: string,
  verification_status: ElectricianRecord["verification_status"],
  active: boolean,
) {
  await adminSetElectrician(electricianId, verification_status, active);
}
