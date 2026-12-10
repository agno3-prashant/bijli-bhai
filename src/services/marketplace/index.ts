import type { ApplyElectricianInput, ElectricianRecord, Profile } from "@/domains/auth/types";
import type {
  AppNotice,
  BookingOffer,
  BookingRecord,
  BookingView,
  CreateBookingInput,
  QuoteInput,
} from "@/domains/booking/types";
import type { ElectricianAvailability, ElectricianVerificationStatus, SkillSlug } from "@/domains/types";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import {
  LOCAL_DEMO_ACCOUNTS,
  LOCAL_DEMO_PASSWORD,
  getLocalSession,
  localAcceptOffer,
  localAdminAssign,
  localAdminRetry,
  localAdminSetStatus,
  localAdvanceJob,
  localApplyElectrician,
  localApproveQuote,
  localAreas,
  localCancelBooking,
  localCreateBooking,
  localCreateQuote,
  localDeclineOffer,
  localElectrician,
  localExpireOffers,
  localGetBooking,
  localListAdminBookings,
  localListElectricians,
  localListMyBookings,
  localListNotices,
  localMarkNoticeRead,
  localPendingOffers,
  localProfile,
  localReplaceAreas,
  localReplaceSkills,
  localSetAvailability,
  localSignIn,
  localSignOut,
  localSignUp,
  localSkills,
  localUpdateElectrician,
  rememberGuestBooking,
  rememberedMobile,
  subscribeMarketplace,
} from "./localStore";

export { LOCAL_DEMO_ACCOUNTS, LOCAL_DEMO_PASSWORD, rememberGuestBooking, rememberedMobile, subscribeMarketplace };

export function isLocalMarketplace() {
  return !isSupabaseConfigured;
}

function friendly(error: { message?: string } | string) {
  const raw = typeof error === "string" ? error : error.message ?? "Request fail ho gaya.";
  if (/could not find the function|schema cache|does not exist|pgrst202|42p01/i.test(raw)) {
    return "Online booking abhi ready nahi. Call ya WhatsApp karein.";
  }
  const map: Record<string, string> = {
    NOT_AUTHENTICATED: "Pehle login karein.",
    NOT_ELECTRICIAN: "Electrician profile nahi mila.",
    ELECTRICIAN_NOT_ELIGIBLE: "Account VERIFIED aur active hona chahiye.",
    ELECTRICIAN_BUSY: "Electrician pehle se kisi job par busy hai.",
    ELECTRICIAN_NOT_ONLINE: "Pehle Go Online karein.",
    NOT_ADMIN: "Admin access nahi hai.",
    NOT_AUTHORIZED: "Is booking ko dekhne ki permission nahi hai.",
    ALREADY_ASSIGNED: "Job kisi aur electrician ko assign ho chuki hai.",
    OFFER_NOT_PENDING: "Offer expire ho chuki hai ya respond ho chuki hai.",
    OFFER_NOT_FOUND: "Offer nahi mili.",
    BOOKING_NOT_FOUND: "Booking nahi mili.",
    BOOKING_CLOSED: "Booking already band ho chuki hai.",
    SCHEDULED_TIME_INVALID: "Schedule future date/time hona chahiye.",
    INVALID_STATUS: "Yeh status change allowed nahi hai.",
    QUOTE_NOT_PENDING: "Quote pending nahi hai.",
  };
  const hit = Object.entries(map).find(([code]) => raw.includes(code));
  return hit ? hit[1] : raw;
}

export async function marketplaceSignIn(email: string, password: string) {
  if (isLocalMarketplace()) {
    localSignIn(email, password);
    return;
  }
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.message);
}

export async function marketplaceSignUp(input: {
  email: string;
  password: string;
  full_name: string;
  phone: string;
}) {
  if (isLocalMarketplace()) {
    localSignUp(input);
    return;
  }
  const { error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: { data: { full_name: input.full_name, phone: input.phone } },
  });
  if (error) throw new Error(error.message);
}

export async function marketplaceSignOut() {
  if (isLocalMarketplace()) {
    localSignOut();
    return;
  }
  await supabase.auth.signOut();
}

export async function loadProfile(userId?: string): Promise<Profile | null> {
  if (isLocalMarketplace()) return localProfile();
  if (!userId) return null;
  try {
    const { data } = await supabase.from("profiles").select("id, role, full_name, phone").eq("id", userId).maybeSingle();
    return (data as Profile) ?? null;
  } catch {
    return null;
  }
}

export async function loadElectrician(userId?: string): Promise<ElectricianRecord | null> {
  if (isLocalMarketplace()) return localElectrician();
  if (!userId) return null;
  try {
    const { data } = await supabase
      .from("electricians")
      .select("id, user_id, display_name, phone, profile_photo, city, locality, latitude, longitude, service_radius_km, years_experience, verification_status, active, availability_status, current_job_id, average_rating, completed_jobs_count")
      .eq("user_id", userId)
      .maybeSingle();
    return (data as ElectricianRecord) ?? null;
  } catch {
    return null;
  }
}

export async function applyElectrician(input: ApplyElectricianInput) {
  if (isLocalMarketplace()) {
    localApplyElectrician(input);
    return;
  }
  const { error } = await supabase.rpc("apply_as_electrician", {
    p_display_name: input.display_name,
    p_phone: input.phone,
    p_city: input.city,
    p_locality: input.locality,
    p_service_radius_km: input.service_radius_km,
    p_years_experience: input.years_experience,
    p_skills: input.skills,
    p_areas: input.areas,
  });
  if (error) throw new Error(friendly(error));
}

export async function setAvailability(status: Extract<ElectricianAvailability, "ONLINE" | "OFFLINE" | "PAUSED">) {
  if (isLocalMarketplace()) {
    localSetAvailability(status);
    return;
  }
  const { error } = await supabase.rpc("set_electrician_availability", { p_status: status });
  if (error) throw new Error(friendly(error));
}

export async function createBooking(input: CreateBookingInput) {
  try {
    if (isLocalMarketplace()) return localCreateBooking(input);
    const { data, error } = await supabase.rpc("create_booking", {
      p_service_slug: input.service_slug,
      p_issue_text: input.issue_text,
      p_timing: input.timing,
      p_scheduled_for: input.scheduled_for ?? null,
      p_city: input.city,
      p_locality: input.locality,
      p_pincode: input.pincode,
      p_landmark: input.landmark,
      p_address_text: input.address_text,
      p_latitude: input.latitude ?? null,
      p_longitude: input.longitude ?? null,
      p_customer_name: input.customer_name,
      p_customer_mobile: input.customer_mobile,
    });
    if (error) throw error;
    const view = data as BookingView;
    if (view?.booking?.reference) rememberGuestBooking(view.booking.reference, input.customer_mobile);
    return view;
  } catch (error) {
    throw new Error(friendly(error as { message?: string }));
  }
}

export async function getBooking(reference: string, mobile?: string) {
  try {
    const pin = mobile ?? rememberedMobile(reference);
    if (isLocalMarketplace()) return localGetBooking(reference, pin);
    const { data, error } = await supabase.rpc("get_booking_view", {
      p_reference: reference,
      p_mobile: pin ?? null,
    });
    if (error) throw error;
    return data as BookingView;
  } catch (error) {
    throw new Error(friendly(error as { message?: string }));
  }
}

export async function listMyBookings() {
  if (isLocalMarketplace()) return localListMyBookings();
  const { data, error } = await supabase.rpc("list_my_bookings");
  if (error) throw new Error(friendly(error));
  return (data ?? []) as BookingView[];
}

export async function listPendingOffers() {
  if (isLocalMarketplace()) {
    localExpireOffers();
    return localPendingOffers();
  }
  const { data, error } = await supabase.rpc("list_my_pending_offers");
  if (error) throw new Error(friendly(error));
  return (data ?? []) as Array<BookingOffer & { booking: BookingRecord }>;
}

export async function acceptOffer(offerId: string) {
  try {
    if (isLocalMarketplace()) return localAcceptOffer(offerId);
    const { data, error } = await supabase.rpc("accept_booking_offer", { p_offer_id: offerId });
    if (error) throw error;
    if (data && typeof data === "object" && "ok" in data && data.ok === false) {
      throw new Error(String((data as { code?: string }).code ?? "ALREADY_ASSIGNED"));
    }
    return data as BookingView;
  } catch (error) {
    throw new Error(friendly(error as { message?: string }));
  }
}

export async function declineOffer(offerId: string, reason?: string) {
  if (isLocalMarketplace()) {
    localDeclineOffer(offerId, reason);
    return;
  }
  const { error } = await supabase.rpc("decline_booking_offer", { p_offer_id: offerId, p_reason: reason ?? null });
  if (error) throw new Error(friendly(error));
}

export async function advanceJob(bookingId: string, to: BookingRecord["status"]) {
  if (isLocalMarketplace()) return localAdvanceJob(bookingId, to);
  const { data, error } = await supabase.rpc("advance_booking_status", { p_booking_id: bookingId, p_to_status: to });
  if (error) throw new Error(friendly(error));
  return data as BookingView;
}

export async function createQuote(bookingId: string, input: QuoteInput) {
  if (isLocalMarketplace()) return localCreateQuote(bookingId, input);
  const { data, error } = await supabase.rpc("create_quote", {
    p_booking_id: bookingId,
    p_labour_amount: input.labour_amount,
    p_material_amount: input.material_amount,
    p_fees_amount: input.fees_amount ?? 0,
    p_discount_amount: input.discount_amount ?? 0,
    p_notes: input.notes ?? null,
  });
  if (error) throw new Error(friendly(error));
  return data as BookingView;
}

export async function approveQuote(quoteId: string, mobile?: string) {
  if (isLocalMarketplace()) return localApproveQuote(quoteId);
  const { data, error } = await supabase.rpc("approve_quote", {
    p_quote_id: quoteId,
    p_mobile: mobile ?? null,
  });
  if (error) throw new Error(friendly(error));
  return data as BookingView;
}

export async function cancelBooking(bookingId: string, reason: string, mobile?: string) {
  if (isLocalMarketplace()) return localCancelBooking(bookingId, reason);
  const { data, error } = await supabase.rpc("cancel_booking", {
    p_booking_id: bookingId,
    p_reason: reason,
    p_mobile: mobile ?? null,
  });
  if (error) throw new Error(friendly(error));
  return data as BookingView;
}

export async function adminAssign(bookingId: string, electricianId: string) {
  if (isLocalMarketplace()) return localAdminAssign(bookingId, electricianId);
  const { data, error } = await supabase.rpc("admin_assign_booking", {
    p_booking_id: bookingId,
    p_electrician_id: electricianId,
  });
  if (error) throw new Error(friendly(error));
  return data as BookingView;
}

export async function adminRetry(bookingId: string) {
  if (isLocalMarketplace()) return localAdminRetry(bookingId);
  const { data, error } = await supabase.rpc("admin_retry_dispatch", { p_booking_id: bookingId });
  if (error) throw new Error(friendly(error));
  return data as BookingView;
}

export async function adminSetElectrician(
  electricianId: string,
  verification: ElectricianVerificationStatus,
  active: boolean,
) {
  if (isLocalMarketplace()) {
    localAdminSetStatus(electricianId, verification, active);
    return;
  }
  const { error } = await supabase.rpc("admin_set_electrician_status", {
    p_electrician_id: electricianId,
    p_verification_status: verification,
    p_active: active,
  });
  if (error) throw new Error(friendly(error));
}

export async function listAdminBookings() {
  if (isLocalMarketplace()) return localListAdminBookings();
  const { data, error } = await supabase.rpc("admin_list_bookings");
  if (error) throw new Error(friendly(error));
  return (data ?? []) as BookingView[];
}

export async function listElectricians() {
  if (isLocalMarketplace()) return localListElectricians();
  const { data, error } = await supabase
    .from("electricians")
    .select("id, user_id, display_name, phone, profile_photo, city, locality, latitude, longitude, service_radius_km, years_experience, verification_status, active, availability_status, current_job_id, average_rating, completed_jobs_count")
    .order("created_at", { ascending: false });
  if (error) throw new Error(friendly(error));
  return (data ?? []) as ElectricianRecord[];
}

export async function updateOwnProfile(
  electricianId: string,
  patch: Partial<Pick<ElectricianRecord, "display_name" | "city" | "locality" | "service_radius_km" | "years_experience" | "phone">>,
) {
  if (isLocalMarketplace()) {
    localUpdateElectrician(electricianId, patch);
    return;
  }
  const { error } = await supabase.from("electricians").update({ ...patch, updated_at: new Date().toISOString() }).eq("id", electricianId);
  if (error) throw new Error(friendly(error));
}

export async function saveSkills(electricianId: string, skills: SkillSlug[]) {
  if (isLocalMarketplace()) {
    localReplaceSkills(electricianId, skills);
    return;
  }
  await supabase.from("electrician_skills").delete().eq("electrician_id", electricianId);
  if (skills.length) {
    const { error } = await supabase.from("electrician_skills").insert(skills.map((skill_slug) => ({ electrician_id: electricianId, skill_slug })));
    if (error) throw new Error(friendly(error));
  }
}

export async function saveAreas(electricianId: string, areas: string[]) {
  if (isLocalMarketplace()) {
    localReplaceAreas(electricianId, areas);
    return;
  }
  await supabase.from("electrician_areas").delete().eq("electrician_id", electricianId);
  if (areas.length) {
    const { error } = await supabase.from("electrician_areas").insert(areas.map((area_name) => ({ electrician_id: electricianId, area_name })));
    if (error) throw new Error(friendly(error));
  }
}

export async function fetchSkills(electricianId: string) {
  if (isLocalMarketplace()) return localSkills(electricianId);
  const { data } = await supabase.from("electrician_skills").select("skill_slug").eq("electrician_id", electricianId);
  return (data ?? []).map((row) => row.skill_slug as string);
}

export async function fetchAreas(electricianId: string) {
  if (isLocalMarketplace()) return localAreas(electricianId);
  const { data } = await supabase.from("electrician_areas").select("area_name").eq("electrician_id", electricianId);
  return (data ?? []).map((row) => row.area_name as string);
}

export function currentLocalUserId() {
  return getLocalSession()?.userId ?? null;
}

function asNotices(data: unknown): AppNotice[] {
  let parsed = data;
  if (typeof data === "string") {
    try {
      parsed = JSON.parse(data);
    } catch {
      parsed = [];
    }
  }
  return Array.isArray(parsed) ? (parsed as AppNotice[]) : [];
}

export async function listNotices(): Promise<AppNotice[]> {
  if (isLocalMarketplace()) return localListNotices();
  const { data, error } = await supabase.rpc("list_my_notices");
  if (error) {
    if (/could not find the function|schema cache|does not exist|pgrst202|42p01/i.test(error.message)) return [];
    throw new Error(friendly(error));
  }
  return asNotices(data);
}

export async function markNoticeRead(id: string) {
  if (isLocalMarketplace()) {
    localMarkNoticeRead(id);
    return;
  }
  const { error } = await supabase.rpc("mark_notice_read", { p_id: id });
  if (error && !/could not find the function|schema cache|does not exist|pgrst202/i.test(error.message)) {
    throw new Error(friendly(error));
  }
}
