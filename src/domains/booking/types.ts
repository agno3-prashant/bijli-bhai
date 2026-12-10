import type { BookingStatus, BookingTiming, OfferStatus } from "@/domains/types";

export type BookingRecord = {
  id: string;
  reference: string;
  customer_id: string | null;
  service_slug: string;
  issue_text: string | null;
  timing: BookingTiming;
  scheduled_for: string | null;
  locality: string | null;
  city: string | null;
  pincode: string | null;
  landmark: string | null;
  address_text: string | null;
  latitude: number | null;
  longitude: number | null;
  customer_name: string | null;
  customer_mobile: string | null;
  status: BookingStatus;
  dispatch_attempt: number;
  created_at: string;
  updated_at: string;
};

export type BookingOffer = {
  id: string;
  booking_id: string;
  electrician_id: string;
  status: OfferStatus;
  offered_at: string;
  expires_at: string;
  responded_at: string | null;
  decline_reason: string | null;
  rank_score: number | null;
  distance_km: number | null;
};

export type QuoteRecord = {
  id: string;
  booking_id: string;
  version: number;
  labour_amount: number;
  material_amount: number;
  fees_amount: number;
  discount_amount: number;
  total_amount: number;
  notes: string | null;
  status: "PENDING" | "APPROVED" | "REJECTED" | "SUPERSEDED";
  created_at: string;
};

export type AssignedElectricianPublic = {
  display_name: string;
  profile_photo: string | null;
  average_rating: number | null;
  completed_jobs_count: number;
};

export type BookingView = {
  booking: BookingRecord;
  offer?: BookingOffer | null;
  quote?: QuoteRecord | null;
  electrician?: AssignedElectricianPublic | null;
};

export type CreateBookingInput = {
  service_slug: string;
  issue_text: string;
  timing: BookingTiming;
  scheduled_for?: string | null;
  city: string;
  locality: string;
  pincode: string;
  landmark: string;
  address_text: string;
  latitude?: number | null;
  longitude?: number | null;
  customer_name: string;
  customer_mobile: string;
};

export type QuoteInput = {
  labour_amount: number;
  material_amount: number;
  fees_amount?: number;
  discount_amount?: number;
  notes?: string;
};

export const BOOKING_STATUS_LABEL: Record<BookingStatus, string> = {
  REQUESTED: "Request received",
  SEARCHING: "Electrician dhoondh rahe hain…",
  OFFERED: "Electrician dhoondh rahe hain…",
  ASSIGNED: "Electrician mil gaya",
  ELECTRICIAN_ON_THE_WAY: "Bhai raste mein hai",
  ARRIVED: "Electrician aa gaya",
  INSPECTION: "Inspection chal rahi hai",
  QUOTE_PENDING: "Estimate approval pending",
  QUOTE_APPROVED: "Estimate approve ho gaya",
  WORK_IN_PROGRESS: "Kaam chal raha hai",
  COMPLETED: "Kaam complete",
  CANCELLED: "Cancel ho gaya",
  NO_ELECTRICIAN_FOUND: "Abhi nearby electrician available nahi mila",
};

export function mapServiceSkill(slug: string) {
  if (slug === "diwali-lights") return "light";
  return slug;
}

export type AppNotice = {
  id: string;
  kind: "booking_update" | "job_offer" | "electrician_applied";
  title: string;
  body: string;
  href: string | null;
  read_at: string | null;
  created_at: string;
};
