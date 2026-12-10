import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export const REVIEW_SERVICES = [
  "Switch & Socket",
  "Fan",
  "Light",
  "MCB / Fuse / DB",
  "Wiring",
  "Inverter",
  "Inspection",
  "Emergency",
  "Diwali Lights / Jhalar",
  "Other",
] as const;

export const FEEDBACK_TAGS = [
  "Professional Behaviour",
  "Time Par Aaye",
  "Price Clear Tha",
  "Problem Solve Hui",
  "Good Work",
  "Recommended",
] as const;

export type ReviewStatus = "PENDING" | "APPROVED" | "REJECTED";

export type PublicReview = {
  id: string;
  customer_name: string;
  locality: string;
  service: string;
  rating: number;
  review_text: string;
  created_at: string;
  booking_id?: string | null;
};

export type ReviewDraft = {
  customer_name: string;
  mobile: string;
  locality: string;
  service: string;
  rating: number;
  review_text: string;
  electrician_name?: string;
  feedback_tags: string[];
  booking_id?: string | null;
};

const LOCAL_KEY = "bijlibhai_reviews_v1";
const LEGACY_PENDING_KEY = "bijlibhai_pending_reviews";

export type AdminReview = PublicReview & {
  mobile: string;
  electrician_name: string | null;
  status: ReviewStatus;
  feedback_tags: string[];
};

type StoredReview = AdminReview & {
  published_at: string | null;
};

function emitReviews() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("bijlibhai:reviews"));
}

export function subscribeReviews(onChange: () => void) {
  if (typeof window === "undefined") return () => undefined;
  const handler = () => onChange();
  window.addEventListener("bijlibhai:reviews", handler);
  return () => window.removeEventListener("bijlibhai:reviews", handler);
}

function readLocalReviews(): StoredReview[] {
  if (typeof window === "undefined") return [];
  const current = JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]") as StoredReview[];
  const legacy = JSON.parse(localStorage.getItem(LEGACY_PENDING_KEY) || "[]") as StoredReview[];
  const ids = new Set(current.map((item) => item.id));
  const merged = [
    ...current,
    ...legacy
      .filter((item) => item?.id && !ids.has(item.id))
      .map((item) => ({ ...item, status: "PENDING" as const, published_at: null })),
  ];
  if (legacy.length) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(merged));
    localStorage.removeItem(LEGACY_PENDING_KEY);
  }
  return merged;
}

function writeLocalReviews(rows: StoredReview[]) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(rows));
  emitReviews();
}

function toPublic(row: StoredReview): PublicReview {
  return {
    id: row.id,
    customer_name: row.customer_name,
    locality: row.locality,
    service: row.service,
    rating: row.rating,
    review_text: row.review_text,
    created_at: row.published_at || row.created_at,
    booking_id: row.booking_id,
  };
}

export async function listApprovedReviews(): Promise<PublicReview[]> {
  if (!isSupabaseConfigured) {
    return readLocalReviews()
      .filter((row) => row.status === "APPROVED")
      .sort((a, b) => (b.published_at || b.created_at).localeCompare(a.published_at || a.created_at))
      .map(toPublic);
  }

  const columns = "id, customer_name, locality, service, rating, review_text, created_at, booking_id";
  const fallback = "id, customer_name, locality, service, rating, review_text, created_at";
  const first = await supabase
    .from("reviews")
    .select(columns)
    .eq("status", "APPROVED")
    .order("created_at", { ascending: false });
  if (first.error && /booking_id/i.test(first.error.message)) {
    const retry = await supabase.from("reviews").select(fallback).eq("status", "APPROVED").order("created_at", { ascending: false });
    if (retry.error || !retry.data) return [];
    return retry.data as PublicReview[];
  }
  if (first.error || !first.data) return [];
  return first.data as PublicReview[];
}

export async function listPendingReviews(): Promise<AdminReview[]> {
  if (!isSupabaseConfigured) {
    return readLocalReviews()
      .filter((row) => row.status === "PENDING")
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  }
  const { data, error } = await supabase.rpc("admin_list_reviews");
  if (error) {
    if (/NOT_ADMIN/.test(error.message)) throw new Error("Sirf admin pending reviews dekh sakta hai.");
    if (/could not find the function|schema cache|does not exist|pgrst202/i.test(error.message)) {
      throw new Error("Review moderation SQL abhi apply nahi hua. supabase/reviews.sql dubara chalao.");
    }
    throw new Error(error.message);
  }
  let parsed: unknown = data;
  if (typeof data === "string") {
    try {
      parsed = JSON.parse(data);
    } catch {
      parsed = [];
    }
  }
  return (Array.isArray(parsed) ? parsed : []) as AdminReview[];
}

export async function moderateReview(id: string, status: Extract<ReviewStatus, "APPROVED" | "REJECTED">) {
  if (!isSupabaseConfigured) {
    const rows = readLocalReviews();
    const row = rows.find((item) => item.id === id);
    if (!row) throw new Error("Review nahi mili.");
    row.status = status;
    row.published_at = status === "APPROVED" ? new Date().toISOString() : null;
    writeLocalReviews(rows);
    return;
  }
  const { error } = await supabase.rpc("admin_set_review_status", {
    p_id: id,
    p_status: status,
  });
  if (error) {
    if (/NOT_ADMIN/.test(error.message)) throw new Error("Sirf admin review approve kar sakta hai.");
    if (/could not find the function|schema cache|does not exist|pgrst202/i.test(error.message)) {
      throw new Error("Review moderation SQL abhi apply nahi hua. supabase/reviews.sql dubara chalao.");
    }
    throw new Error(error.message);
  }
  emitReviews();
}

export function publicCustomerName(name: string) {
  return name.trim().split(/\s+/)[0] || "Customer";
}

export function formatReviewDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export async function submitReview(draft: ReviewDraft): Promise<void> {
  const row = {
    customer_name: draft.customer_name.trim(),
    mobile: draft.mobile.trim(),
    locality: draft.locality.trim(),
    service: draft.service,
    electrician_name: draft.electrician_name?.trim() || null,
    rating: draft.rating,
    review_text: draft.review_text.trim(),
    feedback_tags: draft.feedback_tags,
    status: "PENDING" as const,
  };

  if (isSupabaseConfigured) {
    const payload = draft.booking_id ? { ...row, booking_id: draft.booking_id } : row;
    const { error } = await supabase.from("reviews").insert(payload);
    if (error && /booking_id/i.test(error.message) && draft.booking_id) {
      const retry = await supabase.from("reviews").insert(row);
      if (retry.error) throw retry.error;
      return;
    }
    if (error) throw error;
    return;
  }

  if (typeof window === "undefined") return;
  const existing = readLocalReviews();
  existing.push({
    ...row,
    booking_id: draft.booking_id ?? null,
    feedback_tags: draft.feedback_tags,
    electrician_name: row.electrician_name,
    mobile: row.mobile,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    published_at: null,
  });
  writeLocalReviews(existing);
}
