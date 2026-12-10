import { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";

import { ReviewQueue } from "@/components/admin/ReviewQueue";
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

const QUEUE_ACTIONS: Record<
  ElectricianVerificationStatus,
  Array<{ label: string; status: ElectricianVerificationStatus; active: boolean }>
> = {
  APPLIED: [
    { label: "Under review", status: "UNDER_REVIEW", active: false },
    { label: "Verify", status: "VERIFIED", active: true },
    { label: "Reject", status: "REJECTED", active: false },
  ],
  UNDER_REVIEW: [
    { label: "Verify", status: "VERIFIED", active: true },
    { label: "Reject", status: "REJECTED", active: false },
  ],
  VERIFIED: [{ label: "Suspend", status: "SUSPENDED", active: false }],
  REJECTED: [{ label: "Reopen review", status: "UNDER_REVIEW", active: false }],
  SUSPENDED: [{ label: "Reopen review", status: "UNDER_REVIEW", active: false }],
};

function ageMinutes(iso: string) {
  return Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
}

function stuckPlaybook(status: string) {
  if (status === "SEARCHING" || status === "OFFERED") {
    return "Offer window khatam. Retry dispatch karo, warna customer ko Call ya WhatsApp. Auto-cancel mat karo.";
  }
  if (status === "ASSIGNED" || status === "ELECTRICIAN_ON_THE_WAY") {
    return "Assign hai par aage nahi badha. Dusre electrician ko assign karo, ya customer ko call karo.";
  }
  if (status === "QUOTE_PENDING") {
    return "Quote customer ke paas hai. Call karke confirm karo. Auto-cancel mat karo.";
  }
  return null;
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

      <label className="mt-8 block max-w-md text-sm font-semibold text-navy-700">
        Cancel reason
        <input className="field-input" value={reason} onChange={(e) => setReason(e.target.value)} />
      </label>

      <h2 className="mt-6 font-display text-2xl font-bold">Live bookings</h2>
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
              {stuck ? (
                <p className="mt-2 text-sm font-semibold text-[#F28C38]">
                  Stuck. {stuckPlaybook(booking.status)}
                </p>
              ) : null}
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

      <ReviewQueue />

      <ElectricianQueues rows={rows} onDecide={(id, status, active) => adminSetElectricianStatus(id, status, active).then(load).catch((err) => setError(err instanceof Error ? err.message : "fail"))} />
    </PortalShell>
  );
}

function ElectricianQueues({
  rows,
  onDecide,
}: {
  rows: ElectricianRecord[];
  onDecide: (id: string, status: ElectricianVerificationStatus, active: boolean) => void;
}) {
  const groups = [
    {
      title: "Awaiting decision",
      hint: "Naye applicants. Verify ke baad hi Go Online milega.",
      rows: rows.filter((row) => row.verification_status === "APPLIED" || row.verification_status === "UNDER_REVIEW"),
    },
    {
      title: "On roster",
      hint: "Verified electricians. Suspend tabhi jab kaam rokna ho.",
      rows: rows.filter((row) => row.verification_status === "VERIFIED"),
    },
    {
      title: "Closed",
      hint: "Rejected ya suspended. Reopen se wapas review mein aate hain.",
      rows: rows.filter((row) => row.verification_status === "REJECTED" || row.verification_status === "SUSPENDED"),
    },
  ];

  return (
    <>
      {groups.map((group) => (
        <section key={group.title} className="mt-8">
          <h2 className="font-display text-2xl font-bold">{group.title}</h2>
          <p className="mt-1 text-sm text-navy-600">{group.hint}</p>
          {group.rows.length === 0 ? <p className="mt-3 text-sm text-navy-600">Koi nahi.</p> : null}
          <div className="mt-3 space-y-3">
            {group.rows.map((row) => (
              <article key={row.id} className="rounded-2xl border border-navy-100 bg-white p-4">
                <p className="font-display text-lg font-bold">{row.display_name}</p>
                <p className="text-sm text-navy-600">
                  {row.city}
                  {row.locality ? ` · ${row.locality}` : ""} · {row.verification_status} · {row.active ? "active" : "inactive"} · {row.availability_status}
                  {row.current_job_id ? " · on job" : ""}
                </p>
                {row.phone ? (
                  <a className="text-sm font-semibold text-navy-800" href={`tel:+91${row.phone}`}>
                    {row.phone}
                  </a>
                ) : null}
                <div className="mt-3 flex flex-wrap gap-2">
                  {QUEUE_ACTIONS[row.verification_status].map((action) => (
                    <button
                      key={action.label}
                      type="button"
                      onClick={() => onDecide(row.id, action.status, action.active)}
                      className="rounded-full border border-navy-200 px-3 py-1.5 text-xs font-semibold"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
