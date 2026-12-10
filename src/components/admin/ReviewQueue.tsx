import { useEffect, useState } from "react";

import {
  listPendingReviews,
  moderateReview,
  publicCustomerName,
  subscribeReviews,
  type AdminReview,
} from "@/lib/reviews";

export function ReviewQueue() {
  const [rows, setRows] = useState<AdminReview[]>([]);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");

  async function load() {
    try {
      setRows(await listPendingReviews());
      setError("");
    } catch (err) {
      setRows([]);
      setError(err instanceof Error ? err.message : "Reviews load nahi ho saki.");
    }
  }

  useEffect(() => {
    load();
    return subscribeReviews(load);
  }, []);

  async function decide(id: string, status: "APPROVED" | "REJECTED") {
    setBusyId(id);
    setError("");
    try {
      await moderateReview(id, status);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Review update fail.");
    } finally {
      setBusyId("");
    }
  }

  return (
    <section className="mt-8">
      <h2 className="font-display text-2xl font-bold">Reviews</h2>
      <p className="mt-1 text-sm text-navy-600">
        Sirf approved reviews public site par dikhti hain. Mobile number public nahi hota.
      </p>
      {error ? <p className="mt-3 text-sm font-medium text-red-600">{error}</p> : null}
      {rows.length === 0 && !error ? (
        <p className="mt-3 text-sm text-navy-600">Koi pending review nahi.</p>
      ) : null}
      <div className="mt-3 space-y-3">
        {rows.map((row) => (
          <article key={row.id} className="rounded-2xl border border-navy-100 bg-white p-4">
            <p className="font-display font-bold">
              {publicCustomerName(row.customer_name)} · {row.rating}/5 · {row.service}
            </p>
            <p className="mt-1 text-sm text-navy-700">{row.review_text}</p>
            <p className="mt-2 text-xs text-navy-500">
              Public par dikhega: {publicCustomerName(row.customer_name)} · {row.locality} · {row.service}
              {row.booking_id ? ` · ${row.booking_id}` : ""}
            </p>
            <p className="text-xs text-navy-500">
              Sirf admin: {row.mobile || "mobile nahi"}
              {row.electrician_name ? ` · ${row.electrician_name}` : ""}
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                disabled={busyId === row.id}
                onClick={() => decide(row.id, "APPROVED")}
                className="min-h-10 rounded-full bg-yellow px-4 text-xs font-semibold text-navy-950 disabled:opacity-60"
              >
                Approve
              </button>
              <button
                type="button"
                disabled={busyId === row.id}
                onClick={() => decide(row.id, "REJECTED")}
                className="min-h-10 rounded-full border border-navy-200 px-4 text-xs font-semibold disabled:opacity-60"
              >
                Reject
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
