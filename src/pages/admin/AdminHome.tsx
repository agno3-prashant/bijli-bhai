import { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";

import { PortalShell } from "@/components/electrician/PortalShell";
import type { ElectricianRecord } from "@/domains/auth/types";
import type { BookingView } from "@/domains/booking/types";
import { BOOKING_STATUS_LABEL } from "@/domains/booking/types";
import type { ElectricianVerificationStatus } from "@/domains/types";
import { DISPATCH_V1 } from "@/domains/dispatch/config";
import { useAuth } from "@/lib/auth";
import { CALL_HREF } from "@/lib/contact";
import { adminSetElectricianStatus, listElectriciansForAdmin } from "@/services/electricianService";
import { adminAssign, adminRetry, cancelBooking, listAdminBookings, subscribeMarketplace } from "@/services/marketplace";

const STATUSES: ElectricianVerificationStatus[] = [
  "APPLIED",
  "UNDER_REVIEW",
  "VERIFIED",
  "REJECTED",
  "SUSPENDED",
];

function ageMinutes(iso: string) {
  return Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
}

export default function AdminHome() {
  const { profile } = useAuth();
  const [rows, setRows] = useState<ElectricianRecord[]>([]);
  const [bookings, setBookings] = useState<BookingView[]>([]);
  const [error, setError] = useState("");
  const [reason, setReason] = useState("Admin override");

  async function load() {
    try {
      setRows(await listElectriciansForAdmin());
      setBookings(await listAdminBookings().catch(() => []));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Admin data load fail ho gaya.");
      setRows([]);
    }
  }

  useEffect(() => {
    if (profile?.role !== "admin") return;
    load();
    return subscribeMarketplace(() => load());
  }, [profile?.role]);

  const counts = useMemo(() => {
    const statusOf = (status: string) => bookings.filter((item) => item.booking.status === status).length;
    return {
      searching: statusOf("SEARCHING") + statusOf("OFFERED"),
      assigned: statusOf("ASSIGNED"),
      onway: statusOf("ELECTRICIAN_ON_THE_WAY"),
      arrived: statusOf("ARRIVED"),
      progress: statusOf("WORK_IN_PROGRESS") + statusOf("INSPECTION") + statusOf("QUOTE_PENDING"),
      completed: statusOf("COMPLETED"),
      cancelled: statusOf("CANCELLED"),
      none: statusOf("NO_ELECTRICIAN_FOUND"),
      online: rows.filter((item) => item.availability_status === "ONLINE").length,
      busy: rows.filter((item) => item.availability_status === "BUSY").length,
      offline: rows.filter((item) => item.availability_status === "OFFLINE").length,
    };
  }, [bookings, rows]);

  if (profile && profile.role !== "admin") {
    return <Navigate to="/account" replace />;
  }

  return (
    <PortalShell title="Admin console" audience="admin">
      <h1 className="font-display text-3xl font-extrabold">Dispatch console</h1>
      <p className="mt-2 text-sm text-navy-600">Operations only. Vanity analytics nahi.</p>
      {error ? <p className="mt-3 text-sm font-medium text-red-600">{error}</p> : null}

      <div className="mt-6 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
        {[
          ["Searching", counts.searching],
          ["Assigned", counts.assigned],
          ["On the way", counts.onway],
          ["Arrived", counts.arrived],
          ["In progress", counts.progress],
          ["Completed", counts.completed],
          ["Cancelled", counts.cancelled],
          ["No electrician", counts.none],
          ["Online", counts.online],
          ["Busy", counts.busy],
          ["Offline", counts.offline],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl bg-white p-3">
            <p className="text-xs text-navy-500">{label}</p>
            <p className="font-display text-xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-8 font-display text-2xl font-bold">Live bookings</h2>
      <div className="mt-3 space-y-3">
        {bookings.map((view) => {
          const booking = view.booking;
          const stuck =
            (["SEARCHING", "OFFERED"].includes(booking.status) && ageMinutes(booking.created_at) > DISPATCH_V1.search_timeout_seconds / 60) ||
            (booking.status === "ASSIGNED" && ageMinutes(booking.updated_at) > 20) ||
            (booking.status === "QUOTE_PENDING" && ageMinutes(booking.updated_at) > 30);
          return (
            <article key={booking.id} className="rounded-2xl border border-navy-100 bg-white p-4">
              <p className="font-display font-bold">{booking.reference} · {BOOKING_STATUS_LABEL[booking.status]}</p>
              <p className="text-sm text-navy-600">
                {booking.service_slug} · {booking.locality}, {booking.city} · attempt {booking.dispatch_attempt} · {ageMinutes(booking.created_at)} min
              </p>
              {view.electrician ? <p className="text-sm">Assigned: {view.electrician.display_name}</p> : null}
              {stuck ? <p className="text-sm font-semibold text-[#F28C38]">Flag: stuck — auto-cancel nahi.</p> : null}
              <div className="mt-3 flex flex-wrap gap-2">
                {rows.filter((item) => item.active && item.verification_status === "VERIFIED").map((row) => (
                  <button
                    key={row.id}
                    type="button"
                    className="rounded-full border px-3 py-1.5 text-xs font-semibold"
                    onClick={() => adminAssign(booking.id, row.id).then(load).catch((err) => setError(err.message))}
                  >
                    Assign {row.display_name}
                  </button>
                ))}
                <button type="button" className="rounded-full border px-3 py-1.5 text-xs font-semibold" onClick={() => adminRetry(booking.id).then(load).catch((err) => setError(err.message))}>
                  Retry dispatch
                </button>
                <button
                  type="button"
                  className="rounded-full border px-3 py-1.5 text-xs font-semibold"
                  onClick={() => cancelBooking(booking.id, reason).then(load).catch((err) => setError(err.message))}
                >
                  Cancel
                </button>
                {booking.customer_mobile ? (
                  <a href={CALL_HREF} className="rounded-full border px-3 py-1.5 text-xs font-semibold">
                    Call support line
                  </a>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      <h2 className="mt-8 font-display text-2xl font-bold">Electricians</h2>
      <input className="field-input max-w-md" value={reason} onChange={(e) => setReason(e.target.value)} aria-label="Admin reason" />
      <div className="mt-3 space-y-3">
        {rows.map((row) => (
          <article key={row.id} className="rounded-2xl border border-navy-100 bg-white p-4">
            <p className="font-display text-lg font-bold">{row.display_name}</p>
            <p className="text-sm text-navy-600">
              {row.city} · {row.verification_status} · {row.active ? "active" : "inactive"} · {row.availability_status}
              {row.current_job_id ? " · on job" : ""}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {STATUSES.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => adminSetElectricianStatus(row.id, status, status === "VERIFIED").then(load).catch((err) => setError(err instanceof Error ? err.message : "fail"))}
                  className="rounded-full border border-navy-200 px-3 py-1.5 text-xs font-semibold"
                >
                  {status}
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>
    </PortalShell>
  );
}
