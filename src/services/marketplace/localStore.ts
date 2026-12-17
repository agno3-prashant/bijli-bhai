import { DISPATCH_V1 } from "@/domains/dispatch/config";
import type {
  ElectricianAvailability,
  ElectricianVerificationStatus,
  SkillSlug,
  UserRole,
} from "@/domains/types";
import type { ApplyElectricianInput, ElectricianRecord, Profile } from "@/domains/auth/types";
import type {
  AppNotice,
  AssignedElectricianPublic,
  BookingOffer,
  BookingRecord,
  BookingView,
  CreateBookingInput,
  QuoteInput,
  QuoteRecord,
} from "@/domains/booking/types";
import { BOOKING_STATUS_LABEL, mapServiceSkill } from "@/domains/booking/types";

const KEY = "bijlibhai_marketplace_v1";
const SESSION_KEY = "bijlibhai_local_session";
export const LOCAL_DEMO_PASSWORD = "BijliBhai1!";

export const LOCAL_DEMO_ACCOUNTS = [
  { email: "customer@demo.bijlibhai", role: "customer" as const, name: "Rahul" },
  { email: "electrician@demo.bijlibhai", role: "electrician" as const, name: "Suresh Electrician" },
  { email: "admin@demo.bijlibhai", role: "admin" as const, name: "BijliBhai Ops" },
] as const;

type LocalUser = {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  full_name: string;
  phone: string;
};

type LocalState = {
  users: LocalUser[];
  customers: Array<{ id: string; user_id: string | null; full_name: string | null; phone: string | null }>;
  electricians: ElectricianRecord[];
  skills: Array<{ electrician_id: string; skill_slug: string }>;
  areas: Array<{ electrician_id: string; area_name: string }>;
  bookings: BookingRecord[];
  offers: BookingOffer[];
  assignments: Array<{
    id: string;
    booking_id: string;
    electrician_id: string;
    status: "ACTIVE" | "COMPLETED" | "CANCELLED" | "REASSIGNED";
    assigned_at: string;
  }>;
  quotes: QuoteRecord[];
  history: Array<{ booking_id: string; from_status: string | null; to_status: string; reason?: string }>;
  notices: Array<AppNotice & { user_id: string; booking_id: string | null }>;
};

function uid() {
  return crypto.randomUUID();
}

function nowIso() {
  return new Date().toISOString();
}

function emit() {
  window.dispatchEvent(new Event("bijlibhai:marketplace"));
}

function seed(): LocalState {
  const customerId = "local-user-customer";
  const electricianUserId = "local-user-electrician";
  const adminId = "local-user-admin";
  const electricianId = "local-electrician-1";
  const applicantId = "local-electrician-applicant";
  const customerRowId = "local-customer-1";
  return {
    users: [
      { id: customerId, email: "customer@demo.bijlibhai", password: LOCAL_DEMO_PASSWORD, role: "customer", full_name: "Rahul", phone: "9335641377" },
      { id: electricianUserId, email: "electrician@demo.bijlibhai", password: LOCAL_DEMO_PASSWORD, role: "electrician", full_name: "Suresh Electrician", phone: "9565610183" },
      { id: adminId, email: "admin@demo.bijlibhai", password: LOCAL_DEMO_PASSWORD, role: "admin", full_name: "BijliBhai Ops", phone: "9335641377" },
    ],
    customers: [{ id: customerRowId, user_id: customerId, full_name: "Rahul", phone: "9335641377" }],
    electricians: [
      {
        id: electricianId,
        user_id: electricianUserId,
        display_name: "Suresh Electrician",
        phone: "9565610183",
        profile_photo: null,
        city: "Kanpur",
        locality: "Swaroop Nagar",
        latitude: 26.4499,
        longitude: 80.3319,
        service_radius_km: 8,
        years_experience: 7,
        verification_status: "VERIFIED",
        active: true,
        availability_status: "OFFLINE",
        current_job_id: null,
        average_rating: null,
        completed_jobs_count: 0,
      },
      {
        id: applicantId,
        user_id: "local-user-applicant",
        display_name: "Amit Applicant",
        phone: "9000000001",
        profile_photo: null,
        city: "Unnao",
        locality: "Civil Lines",
        latitude: null,
        longitude: null,
        service_radius_km: 6,
        years_experience: 3,
        verification_status: "APPLIED",
        active: false,
        availability_status: "OFFLINE",
        current_job_id: null,
        average_rating: null,
        completed_jobs_count: 0,
      },
    ],
    skills: [
      ..."switch-socket,fan,light,mcb-db,wiring,inverter,inspection,emergency".split(",").map((skill_slug) => ({ electrician_id: electricianId, skill_slug })),
      { electrician_id: applicantId, skill_slug: "fan" },
    ],
    areas: [
      ..."Kanpur,Shuklaganj,Unnao".split(",").map((area_name) => ({ electrician_id: electricianId, area_name })),
      { electrician_id: applicantId, area_name: "Unnao" },
    ],
    bookings: [],
    offers: [],
    assignments: [],
    quotes: [],
    history: [],
    notices: [
      {
        id: "local-notice-applicant",
        user_id: adminId,
        booking_id: null,
        kind: "electrician_applied",
        title: "Naya electrician",
        body: "Amit Applicant ne apply kiya.",
        href: "/admin",
        read_at: null,
        created_at: new Date().toISOString(),
      },
    ],
  };
}

function read(): LocalState {
  if (typeof window === "undefined") return seed();
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    const next = seed();
    localStorage.setItem(KEY, JSON.stringify(next));
    return next;
  }
  try {
    const state = JSON.parse(raw) as LocalState;
    if (!Array.isArray(state.notices)) state.notices = [];
    return state;
  } catch {
    const next = seed();
    localStorage.setItem(KEY, JSON.stringify(next));
    return next;
  }
}

function write(state: LocalState) {
  localStorage.setItem(KEY, JSON.stringify(state));
  emit();
}

export function getLocalSession(): { userId: string } | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as { userId: string };
  } catch {
    return null;
  }
}

function requireUser() {
  const session = getLocalSession();
  if (!session) throw new Error("NOT_AUTHENTICATED");
  const user = read().users.find((item) => item.id === session.userId);
  if (!user) throw new Error("NOT_AUTHENTICATED");
  return user;
}

export function localSignIn(email: string, password: string) {
  const user = read().users.find((item) => item.email.toLowerCase() === email.trim().toLowerCase());
  if (!user || user.password !== password) throw new Error("Email ya password galat hai.");
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
  emit();
  return user;
}

export function localSignUp(input: { email: string; password: string; full_name: string; phone: string; role?: UserRole }) {
  const state = read();
  if (state.users.some((item) => item.email.toLowerCase() === input.email.trim().toLowerCase())) {
    throw new Error("Is email se account pehle se hai.");
  }
  const user: LocalUser = {
    id: uid(),
    email: input.email.trim().toLowerCase(),
    password: input.password,
    role: input.role === "electrician" ? "customer" : "customer",
    full_name: input.full_name.trim(),
    phone: input.phone.trim(),
  };
  state.users.push(user);
  state.customers.push({ id: uid(), user_id: user.id, full_name: user.full_name, phone: user.phone });
  write(state);
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
  emit();
  return user;
}

export function localSignOut() {
  sessionStorage.removeItem(SESSION_KEY);
  emit();
}

export function localProfile(): Profile | null {
  const session = getLocalSession();
  if (!session) return null;
  const user = read().users.find((item) => item.id === session.userId);
  if (!user) return null;
  return { id: user.id, role: user.role, full_name: user.full_name, phone: user.phone };
}

export function localElectrician(): ElectricianRecord | null {
  const session = getLocalSession();
  if (!session) return null;
  return read().electricians.find((item) => item.user_id === session.userId) ?? null;
}

export function localApplyElectrician(input: ApplyElectricianInput) {
  const user = requireUser();
  const state = read();
  let row = state.electricians.find((item) => item.user_id === user.id);
  if (!row) {
    row = {
      id: uid(),
      user_id: user.id,
      display_name: input.display_name,
      phone: input.phone,
      profile_photo: null,
      city: input.city,
      locality: input.locality,
      latitude: null,
      longitude: null,
      service_radius_km: input.service_radius_km,
      years_experience: input.years_experience,
      verification_status: "APPLIED",
      active: false,
      availability_status: "OFFLINE",
      current_job_id: null,
      average_rating: null,
      completed_jobs_count: 0,
    };
    state.electricians.push(row);
  } else {
    Object.assign(row, {
      display_name: input.display_name,
      phone: input.phone,
      city: input.city,
      locality: input.locality,
      service_radius_km: input.service_radius_km,
      years_experience: input.years_experience,
    });
  }
  user.role = "electrician";
  user.full_name = input.display_name;
  user.phone = input.phone;
  state.skills = state.skills.filter((item) => item.electrician_id !== row.id);
  state.areas = state.areas.filter((item) => item.electrician_id !== row.id);
  input.skills.forEach((skill_slug) => state.skills.push({ electrician_id: row.id, skill_slug }));
  input.areas.forEach((area_name) => state.areas.push({ electrician_id: row.id, area_name }));
  if (row.verification_status === "APPLIED") {
    notifyAdmins(state, {
      kind: "electrician_applied",
      title: "Naya electrician",
      body: `${row.display_name} ne apply kiya.`,
      href: "/admin",
      booking_id: null,
    });
  }
  write(state);
}

export function localSetAvailability(status: Extract<ElectricianAvailability, "ONLINE" | "OFFLINE" | "PAUSED">) {
  const user = requireUser();
  const state = read();
  const row = state.electricians.find((item) => item.user_id === user.id);
  if (!row) throw new Error("NOT_ELECTRICIAN");
  if (row.availability_status === "BUSY" || row.current_job_id) throw new Error("ELECTRICIAN_BUSY");
  if (status === "ONLINE" && (row.verification_status !== "VERIFIED" || !row.active)) {
    throw new Error("ELECTRICIAN_NOT_ELIGIBLE");
  }
  row.availability_status = status;
  write(state);
}

export function localAdminSetStatus(
  electricianId: string,
  verification_status: ElectricianVerificationStatus,
  active: boolean,
) {
  const user = requireUser();
  if (user.role !== "admin") throw new Error("NOT_ADMIN");
  const state = read();
  const row = state.electricians.find((item) => item.id === electricianId);
  if (!row) throw new Error("NOT_FOUND");
  row.verification_status = verification_status;
  row.active = active;
  if (!active || verification_status === "SUSPENDED" || verification_status === "REJECTED") {
    row.availability_status = "OFFLINE";
  }
  write(state);
}

function reference() {
  const token = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `BB-${token}`;
}

const CUSTOMER_NOTICE_STATUSES = new Set<BookingRecord["status"]>([
  "ASSIGNED",
  "QUOTE_PENDING",
  "COMPLETED",
  "CANCELLED",
  "NO_ELECTRICIAN_FOUND",
]);

function pushNotice(
  state: LocalState,
  notice: Omit<LocalState["notices"][number], "id" | "read_at" | "created_at">,
) {
  state.notices.unshift({
    ...notice,
    id: uid(),
    read_at: null,
    created_at: nowIso(),
  });
  state.notices = state.notices.slice(0, 80);
}

function notifyAdmins(
  state: LocalState,
  notice: Omit<LocalState["notices"][number], "id" | "user_id" | "read_at" | "created_at">,
) {
  state.users
    .filter((user) => user.role === "admin")
    .forEach((user) => pushNotice(state, { ...notice, user_id: user.id }));
}

function setStatus(state: LocalState, booking: BookingRecord, to: BookingRecord["status"], reason?: string) {
  const from = booking.status;
  state.history.push({ booking_id: booking.id, from_status: from, to_status: to, reason });
  booking.status = to;
  booking.updated_at = nowIso();
  if (from === to || !CUSTOMER_NOTICE_STATUSES.has(to)) return;
  const customer = state.customers.find((item) => item.id === booking.customer_id);
  if (!customer?.user_id) return;
  pushNotice(state, {
    user_id: customer.user_id,
    booking_id: booking.id,
    kind: "booking_update",
    title: booking.reference,
    body: BOOKING_STATUS_LABEL[to],
    href: `/booking/${booking.reference}`,
  });
}

function eligible(state: LocalState, booking: BookingRecord) {
  const skill = mapServiceSkill(booking.service_slug);
  return state.electricians.filter((row) => {
    if (row.verification_status !== "VERIFIED" || !row.active) return false;
    if (row.availability_status !== "ONLINE" || row.current_job_id) return false;
    const skills = state.skills.filter((item) => item.electrician_id === row.id).map((item) => item.skill_slug);
    if (skills.length && !skills.includes(skill) && skill !== "inspection") return false;
    const areas = state.areas.filter((item) => item.electrician_id === row.id).map((item) => item.area_name);
    if (booking.city && areas.length && !areas.includes(booking.city) && row.city !== booking.city) return false;
    return true;
  });
}

function dispatch(state: LocalState, booking: BookingRecord) {
  if (booking.dispatch_attempt >= DISPATCH_V1.max_dispatch_attempts) {
    setStatus(state, booking, "NO_ELECTRICIAN_FOUND");
    return;
  }
  booking.dispatch_attempt += 1;
  const batch = eligible(state, booking).slice(0, DISPATCH_V1.offer_batch_size);
  if (batch.length === 0) {
    if (booking.dispatch_attempt >= DISPATCH_V1.max_dispatch_attempts) {
      setStatus(state, booking, "NO_ELECTRICIAN_FOUND");
    } else {
      setStatus(state, booking, "SEARCHING");
    }
    return;
  }
  const expires = new Date(Date.now() + DISPATCH_V1.offer_timeout_seconds * 1000).toISOString();
  batch.forEach((row) => {
    state.offers.push({
      id: uid(),
      booking_id: booking.id,
      electrician_id: row.id,
      status: "PENDING",
      offered_at: nowIso(),
      expires_at: expires,
      responded_at: null,
      decline_reason: null,
      rank_score: 1,
      distance_km: row.city === booking.city ? 3.2 : 7.4,
    });
    pushNotice(state, {
      user_id: row.user_id,
      booking_id: booking.id,
      kind: "job_offer",
      title: "Nayi job",
      body: [booking.locality, booking.city].filter(Boolean).join(", ") || booking.service_slug,
      href: "/electrician",
    });
  });
  setStatus(state, booking, "OFFERED");
}

export function localExpireOffers() {
  const state = read();
  const now = Date.now();
  let changed = false;
  state.offers.forEach((offer) => {
    if (offer.status === "PENDING" && new Date(offer.expires_at).getTime() <= now) {
      offer.status = "EXPIRED";
      offer.responded_at = nowIso();
      changed = true;
    }
  });
  state.bookings.forEach((booking) => {
    if (!["SEARCHING", "OFFERED"].includes(booking.status)) return;
    const pending = state.offers.some((offer) => offer.booking_id === booking.id && offer.status === "PENDING");
    if (!pending) {
      dispatch(state, booking);
      changed = true;
    }
  });
  if (changed) write(state);
}

export function localCreateBooking(input: CreateBookingInput): BookingView {
  const session = getLocalSession();
  const state = read();
  let customerId: string | null = null;
  if (session) {
    const existing = state.customers.find((item) => item.user_id === session.userId);
    if (existing) customerId = existing.id;
    else {
      customerId = uid();
      state.customers.push({
        id: customerId,
        user_id: session.userId,
        full_name: input.customer_name,
        phone: input.customer_mobile,
      });
    }
  }
  if (input.timing === "SCHEDULED") {
    if (!input.scheduled_for || new Date(input.scheduled_for).getTime() <= Date.now()) {
      throw new Error("SCHEDULED_TIME_INVALID");
    }
  }
  const booking: BookingRecord = {
    id: uid(),
    reference: reference(),
    customer_id: customerId,
    service_slug: input.service_slug,
    issue_text: input.issue_text,
    timing: input.timing,
    scheduled_for: input.scheduled_for ?? null,
    locality: input.locality,
    city: input.city,
    pincode: input.pincode,
    landmark: input.landmark,
    address_text: input.address_text,
    latitude: input.latitude ?? null,
    longitude: input.longitude ?? null,
    customer_name: input.customer_name,
    customer_mobile: input.customer_mobile,
    status: input.timing === "NOW" ? "SEARCHING" : "REQUESTED",
    dispatch_attempt: 0,
    created_at: nowIso(),
    updated_at: nowIso(),
  };
  state.bookings.push(booking);
  state.history.push({ booking_id: booking.id, from_status: null, to_status: booking.status });
  if (booking.timing === "NOW") dispatch(state, booking);
  write(state);
  rememberGuestBooking(booking.reference, booking.customer_mobile ?? "");
  return viewFor(state, booking);
}

export function rememberGuestBooking(reference: string, mobile: string) {
  if (typeof window === "undefined" || !reference) return;
  const raw = JSON.parse(localStorage.getItem("bijlibhai_my_bookings") || "[]") as Array<{ reference: string; mobile: string }>;
  const next = raw.filter((item) => item.reference !== reference);
  next.push({ reference, mobile });
  localStorage.setItem("bijlibhai_my_bookings", JSON.stringify(next));
}

export function rememberedMobile(reference: string): string | undefined {
  if (typeof window === "undefined") return undefined;
  const raw = JSON.parse(localStorage.getItem("bijlibhai_my_bookings") || "[]") as Array<{ reference: string; mobile: string }>;
  return raw.find((item) => item.reference === reference)?.mobile;
}

function publicElectrician(state: LocalState, booking: BookingRecord): AssignedElectricianPublic | null {
  const assignment = state.assignments.find((item) => item.booking_id === booking.id && item.status === "ACTIVE");
  if (!assignment) return null;
  const row = state.electricians.find((item) => item.id === assignment.electrician_id);
  if (!row) return null;
  return {
    display_name: row.display_name,
    profile_photo: row.profile_photo,
    average_rating: row.average_rating,
    completed_jobs_count: row.completed_jobs_count,
  };
}

function viewFor(state: LocalState, booking: BookingRecord, electricianId?: string): BookingView {
  return {
    booking,
    offer: electricianId
      ? state.offers.find((item) => item.booking_id === booking.id && item.electrician_id === electricianId) ?? null
      : null,
    quote: state.quotes.filter((item) => item.booking_id === booking.id).sort((a, b) => b.version - a.version)[0] ?? null,
    electrician: publicElectrician(state, booking),
  };
}

function canSeeBooking(state: LocalState, booking: BookingRecord) {
  const session = getLocalSession();
  if (!session) return false;
  const user = state.users.find((item) => item.id === session.userId);
  if (!user) return false;
  if (user.role === "admin") return true;
  const customer = state.customers.find((item) => item.user_id === user.id);
  if (customer && booking.customer_id === customer.id) return true;
  const electrician = state.electricians.find((item) => item.user_id === user.id);
  if (!electrician) return false;
  return (
    state.assignments.some((item) => item.booking_id === booking.id && item.electrician_id === electrician.id) ||
    state.offers.some((item) => item.booking_id === booking.id && item.electrician_id === electrician.id)
  );
}

export function localGetBooking(reference: string, mobile?: string): BookingView {
  localExpireOffers();
  const state = read();
  const booking = state.bookings.find((item) => item.reference === reference);
  if (!booking) throw new Error("BOOKING_NOT_FOUND");
  const session = getLocalSession();
  const guestOk = Boolean(mobile && booking.customer_mobile === mobile);
  if (!guestOk && !canSeeBooking(state, booking)) {
    const remembered = (JSON.parse(localStorage.getItem("bijlibhai_my_bookings") || "[]") as Array<{ reference: string }>)
      .some((item) => item.reference === reference);
    if (!remembered && !session) throw new Error("NOT_AUTHORIZED");
  }
  return viewFor(state, booking);
}

export function localListMyBookings(): BookingView[] {
  const session = getLocalSession();
  const state = read();
  if (session) {
    const customer = state.customers.find((item) => item.user_id === session.userId);
    return state.bookings
      .filter((item) => item.customer_id === customer?.id)
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .map((item) => viewFor(state, item));
  }
  const remembered = JSON.parse(localStorage.getItem("bijlibhai_my_bookings") || "[]") as Array<{ reference: string; mobile: string }>;
  return remembered
    .map((item) => state.bookings.find((booking) => booking.reference === item.reference))
    .filter((item): item is BookingRecord => Boolean(item))
    .map((item) => viewFor(state, item));
}

export function localPendingOffers(): Array<BookingOffer & { booking: BookingRecord }> {
  localExpireOffers();
  const electrician = localElectrician();
  if (!electrician) return [];
  const state = read();
  return state.offers
    .filter((item) => item.electrician_id === electrician.id && item.status === "PENDING")
    .map((offer) => {
      const booking = state.bookings.find((item) => item.id === offer.booking_id);
      if (!booking) return null;
      return {
        ...offer,
        booking: {
          ...booking,
          address_text: null,
          landmark: null,
          pincode: null,
          customer_name: null,
          customer_mobile: null,
          latitude: null,
          longitude: null,
        },
      };
    })
    .filter((item): item is BookingOffer & { booking: BookingRecord } => Boolean(item));
}

export function localAcceptOffer(offerId: string) {
  const electrician = localElectrician();
  if (!electrician) throw new Error("NOT_ELECTRICIAN");
  const state = read();
  const live = state.electricians.find((item) => item.id === electrician.id)!;
  if (live.verification_status !== "VERIFIED" || !live.active) throw new Error("ELECTRICIAN_NOT_ELIGIBLE");
  if (!["ONLINE", "BUSY"].includes(live.availability_status)) throw new Error("ELECTRICIAN_NOT_ONLINE");
  if (live.current_job_id) throw new Error("ELECTRICIAN_BUSY");
  const offer = state.offers.find((item) => item.id === offerId && item.electrician_id === live.id);
  if (!offer) throw new Error("OFFER_NOT_FOUND");
  if (offer.status !== "PENDING" || new Date(offer.expires_at).getTime() <= Date.now()) {
    throw new Error("OFFER_NOT_PENDING");
  }
  const booking = state.bookings.find((item) => item.id === offer.booking_id)!;
  if (!["SEARCHING", "OFFERED"].includes(booking.status) || state.assignments.some((item) => item.booking_id === booking.id && item.status === "ACTIVE")) {
    throw new Error("ALREADY_ASSIGNED");
  }
  state.assignments.push({
    id: uid(),
    booking_id: booking.id,
    electrician_id: live.id,
    status: "ACTIVE",
    assigned_at: nowIso(),
  });
  offer.status = "ACCEPTED";
  offer.responded_at = nowIso();
  state.offers
    .filter((item) => item.booking_id === booking.id && item.id !== offer.id && item.status === "PENDING")
    .forEach((item) => {
      item.status = "CANCELLED";
      item.responded_at = nowIso();
    });
  setStatus(state, booking, "ASSIGNED");
  live.availability_status = "BUSY";
  live.current_job_id = booking.id;
  write(state);
  return viewFor(state, booking, live.id);
}

export function localDeclineOffer(offerId: string, reason?: string) {
  const electrician = localElectrician();
  if (!electrician) throw new Error("NOT_ELECTRICIAN");
  const state = read();
  const offer = state.offers.find((item) => item.id === offerId && item.electrician_id === electrician.id);
  if (!offer || offer.status !== "PENDING") throw new Error("OFFER_NOT_PENDING");
  offer.status = "DECLINED";
  offer.responded_at = nowIso();
  offer.decline_reason = reason ?? null;
  const booking = state.bookings.find((item) => item.id === offer.booking_id)!;
  const pending = state.offers.some((item) => item.booking_id === booking.id && item.status === "PENDING");
  if (!pending && ["SEARCHING", "OFFERED"].includes(booking.status)) dispatch(state, booking);
  write(state);
}

const ELECTRICIAN_TRANSITIONS: Record<string, string[]> = {
  ASSIGNED: ["ELECTRICIAN_ON_THE_WAY"],
  ELECTRICIAN_ON_THE_WAY: ["ARRIVED"],
  ARRIVED: ["INSPECTION"],
  INSPECTION: ["QUOTE_PENDING", "WORK_IN_PROGRESS"],
  QUOTE_APPROVED: ["WORK_IN_PROGRESS"],
  WORK_IN_PROGRESS: ["COMPLETED"],
};

export function localAdvanceJob(bookingId: string, to: BookingRecord["status"]) {
  const electrician = localElectrician();
  if (!electrician) throw new Error("NOT_ELECTRICIAN");
  const state = read();
  const booking = state.bookings.find((item) => item.id === bookingId);
  if (!booking) throw new Error("BOOKING_NOT_FOUND");
  const assigned = state.assignments.some((item) => item.booking_id === booking.id && item.electrician_id === electrician.id && item.status === "ACTIVE");
  if (!assigned) throw new Error("NOT_AUTHORIZED");
  if (!(ELECTRICIAN_TRANSITIONS[booking.status] ?? []).includes(to)) throw new Error("INVALID_STATUS");
  if (to === "WORK_IN_PROGRESS" && booking.status === "INSPECTION") {
    // inspection-only jobs may skip quote
  }
  setStatus(state, booking, to);
  if (to === "COMPLETED") {
    const assignment = state.assignments.find((item) => item.booking_id === booking.id && item.status === "ACTIVE");
    if (assignment) assignment.status = "COMPLETED";
    const live = state.electricians.find((item) => item.id === electrician.id)!;
    live.availability_status = "ONLINE";
    live.current_job_id = null;
    live.completed_jobs_count += 1;
  }
  write(state);
  return viewFor(state, booking, electrician.id);
}

export function localCreateQuote(bookingId: string, input: QuoteInput) {
  const electrician = localElectrician();
  if (!electrician) throw new Error("NOT_ELECTRICIAN");
  const state = read();
  const booking = state.bookings.find((item) => item.id === bookingId);
  if (!booking) throw new Error("BOOKING_NOT_FOUND");
  state.quotes
    .filter((item) => item.booking_id === bookingId && item.status === "PENDING")
    .forEach((item) => {
      item.status = "SUPERSEDED";
    });
  const version = state.quotes.filter((item) => item.booking_id === bookingId).length + 1;
  const total =
    Number(input.labour_amount) +
    Number(input.material_amount) +
    Number(input.fees_amount ?? 0) -
    Number(input.discount_amount ?? 0);
  state.quotes.push({
    id: uid(),
    booking_id: bookingId,
    version,
    labour_amount: Number(input.labour_amount),
    material_amount: Number(input.material_amount),
    fees_amount: Number(input.fees_amount ?? 0),
    discount_amount: Number(input.discount_amount ?? 0),
    total_amount: total,
    notes: input.notes ?? null,
    status: "PENDING",
    created_at: nowIso(),
  });
  setStatus(state, booking, "QUOTE_PENDING");
  write(state);
  return viewFor(state, booking, electrician.id);
}

export function localApproveQuote(quoteId: string) {
  const state = read();
  const quote = state.quotes.find((item) => item.id === quoteId);
  if (!quote || quote.status !== "PENDING") throw new Error("QUOTE_NOT_PENDING");
  const booking = state.bookings.find((item) => item.id === quote.booking_id)!;
  if (!canSeeBooking(state, booking) && !getLocalSession()) throw new Error("NOT_AUTHORIZED");
  quote.status = "APPROVED";
  setStatus(state, booking, "QUOTE_APPROVED");
  write(state);
  return viewFor(state, booking);
}

export function localCancelBooking(bookingId: string, reason: string) {
  const state = read();
  const booking = state.bookings.find((item) => item.id === bookingId);
  if (!booking) throw new Error("BOOKING_NOT_FOUND");
  const user = getLocalSession() ? requireUser() : null;
  const electrician = localElectrician();
  if (user?.role !== "admin" && !canSeeBooking(state, booking) && !electrician) {
    throw new Error("NOT_AUTHORIZED");
  }
  if (["COMPLETED", "CANCELLED"].includes(booking.status)) throw new Error("BOOKING_CLOSED");
  state.offers
    .filter((item) => item.booking_id === booking.id && item.status === "PENDING")
    .forEach((item) => {
      item.status = "CANCELLED";
      item.responded_at = nowIso();
    });
  const assignment = state.assignments.find((item) => item.booking_id === booking.id && item.status === "ACTIVE");
  if (assignment) {
    assignment.status = "CANCELLED";
    const live = state.electricians.find((item) => item.id === assignment.electrician_id);
    if (live) {
      live.availability_status = "ONLINE";
      live.current_job_id = null;
    }
  }
  setStatus(state, booking, "CANCELLED", reason);
  write(state);
  return viewFor(state, booking);
}

export function localAdminAssign(bookingId: string, electricianId: string) {
  const user = requireUser();
  if (user.role !== "admin") throw new Error("NOT_ADMIN");
  const state = read();
  const booking = state.bookings.find((item) => item.id === bookingId);
  const electrician = state.electricians.find((item) => item.id === electricianId);
  if (!booking || !electrician) throw new Error("NOT_FOUND");
  if (state.assignments.some((item) => item.booking_id === booking.id && item.status === "ACTIVE")) {
    throw new Error("ALREADY_ASSIGNED");
  }
  if (electrician.current_job_id) throw new Error("ELECTRICIAN_BUSY");
  if (electrician.verification_status !== "VERIFIED" || !electrician.active) throw new Error("ELECTRICIAN_NOT_ELIGIBLE");
  state.assignments.push({
    id: uid(),
    booking_id: booking.id,
    electrician_id: electrician.id,
    status: "ACTIVE",
    assigned_at: nowIso(),
  });
  state.offers
    .filter((item) => item.booking_id === booking.id && item.status === "PENDING")
    .forEach((item) => {
      item.status = "CANCELLED";
      item.responded_at = nowIso();
    });
  setStatus(state, booking, "ASSIGNED", "manual assign");
  electrician.availability_status = "BUSY";
  electrician.current_job_id = booking.id;
  write(state);
  return viewFor(state, booking);
}

export function localAdminRetry(bookingId: string) {
  const user = requireUser();
  if (user.role !== "admin") throw new Error("NOT_ADMIN");
  const state = read();
  const booking = state.bookings.find((item) => item.id === bookingId);
  if (!booking) throw new Error("NOT_FOUND");
  if (!["SEARCHING", "OFFERED", "NO_ELECTRICIAN_FOUND", "REQUESTED"].includes(booking.status)) {
    throw new Error("INVALID_STATUS");
  }
  booking.dispatch_attempt = Math.max(0, booking.dispatch_attempt - 1);
  dispatch(state, booking);
  write(state);
  return viewFor(state, booking);
}

export function localListAdminBookings() {
  const user = requireUser();
  if (user.role !== "admin") throw new Error("NOT_ADMIN");
  return read().bookings.sort((a, b) => b.created_at.localeCompare(a.created_at)).map((booking) => viewFor(read(), booking));
}

export function localListElectricians() {
  return read().electricians;
}

export function localUpdateElectrician(
  electricianId: string,
  patch: Partial<Pick<ElectricianRecord, "display_name" | "city" | "locality" | "service_radius_km" | "years_experience" | "phone">>,
) {
  const live = localElectrician();
  if (!live || live.id !== electricianId) throw new Error("NOT_AUTHORIZED");
  const state = read();
  Object.assign(state.electricians.find((item) => item.id === electricianId)!, patch);
  write(state);
}

export function localReplaceSkills(electricianId: string, skills: SkillSlug[]) {
  const live = localElectrician();
  if (!live || live.id !== electricianId) throw new Error("NOT_AUTHORIZED");
  const state = read();
  state.skills = state.skills.filter((item) => item.electrician_id !== electricianId);
  skills.forEach((skill_slug) => state.skills.push({ electrician_id: electricianId, skill_slug }));
  write(state);
}

export function localReplaceAreas(electricianId: string, areas: string[]) {
  const live = localElectrician();
  if (!live || live.id !== electricianId) throw new Error("NOT_AUTHORIZED");
  const state = read();
  state.areas = state.areas.filter((item) => item.electrician_id !== electricianId);
  areas.forEach((area_name) => state.areas.push({ electrician_id: electricianId, area_name }));
  write(state);
}

export function localSkills(electricianId: string) {
  return read().skills.filter((item) => item.electrician_id === electricianId).map((item) => item.skill_slug);
}

export function localAreas(electricianId: string) {
  return read().areas.filter((item) => item.electrician_id === electricianId).map((item) => item.area_name);
}

export function localListAssignedJobs() {
  const electrician = localElectrician();
  if (!electrician) return [];
  const state = read();
  return state.assignments
    .filter((item) => item.electrician_id === electrician.id)
    .map((item) => {
      const booking = state.bookings.find((row) => row.id === item.booking_id);
      if (!booking) return null;
      return {
        id: booking.id,
        reference: booking.reference,
        service_slug: booking.service_slug,
        issue_text: booking.issue_text,
        locality: booking.locality,
        city: booking.city,
        status: booking.status,
        assigned_at: item.assigned_at,
        assignment_status: item.status,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
}

export function localListNotices(): AppNotice[] {
  const session = getLocalSession();
  if (!session) return [];
  return read()
    .notices.filter((item) => item.user_id === session.userId)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 20)
    .map((item) => ({
      id: item.id,
      kind: item.kind,
      title: item.title,
      body: item.body,
      href: item.href,
      read_at: item.read_at,
      created_at: item.created_at,
    }));
}

export function localMarkNoticeRead(id: string) {
  const session = getLocalSession();
  if (!session) return;
  const state = read();
  const notice = state.notices.find((item) => item.id === id && item.user_id === session.userId);
  if (!notice || notice.read_at) return;
  notice.read_at = nowIso();
  write(state);
}

export function subscribeMarketplace(onChange: () => void) {
  const handler = () => onChange();
  window.addEventListener("bijlibhai:marketplace", handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener("bijlibhai:marketplace", handler);
    window.removeEventListener("storage", handler);
  };
}
