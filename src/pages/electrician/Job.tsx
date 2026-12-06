import { type FormEvent, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { PortalShell } from "@/components/electrician/PortalShell";
import type { BookingRecord, BookingView } from "@/domains/booking/types";
import { BOOKING_STATUS_LABEL } from "@/domains/booking/types";
import { advanceJob, createQuote, getBooking, subscribeMarketplace } from "@/services/marketplace";

const NEXT: Partial<Record<BookingRecord["status"], BookingRecord["status"]>> = {
  ASSIGNED: "ELECTRICIAN_ON_THE_WAY",
  ELECTRICIAN_ON_THE_WAY: "ARRIVED",
  ARRIVED: "INSPECTION",
  QUOTE_APPROVED: "WORK_IN_PROGRESS",
  WORK_IN_PROGRESS: "COMPLETED",
};

const NEXT_LABEL: Partial<Record<BookingRecord["status"], string>> = {
  ASSIGNED: "On The Way",
  ELECTRICIAN_ON_THE_WAY: "Arrived",
  ARRIVED: "Start Inspection",
  QUOTE_APPROVED: "Start Work",
  WORK_IN_PROGRESS: "Complete Work",
};

export default function ElectricianJob() {
  const { reference = "" } = useParams();
  const [view, setView] = useState<BookingView | null>(null);
  const [error, setError] = useState("");
  const [labour, setLabour] = useState("199");
  const [material, setMaterial] = useState("0");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const load = () => getBooking(reference).then(setView).catch((err) => setError(err.message));
    load();
    return subscribeMarketplace(load);
  }, [reference]);

  const booking = view?.booking;
  const maps = booking
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${booking.address_text ?? ""} ${booking.locality ?? ""} ${booking.city ?? ""}`)}`
    : "#";

  async function goNext() {
    if (!booking || !NEXT[booking.status]) return;
    try {
      setView(await advanceJob(booking.id, NEXT[booking.status]!));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Status update fail.");
    }
  }

  async function onQuote(event: FormEvent) {
    event.preventDefault();
    if (!booking) return;
    try {
      setView(await createQuote(booking.id, { labour_amount: Number(labour), material_amount: Number(material), notes }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Quote fail.");
    }
  }

  return (
    <PortalShell title="Active job" audience="electrician">
      <p className="text-xs font-semibold uppercase text-navy-500">{reference}</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold">
        {booking ? BOOKING_STATUS_LABEL[booking.status] : "Job"}
      </h1>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      {booking ? (
        <div className="mt-5 space-y-4">
          <div className="rounded-2xl border border-navy-100 bg-white p-4 text-sm">
            <p>{booking.service_slug}</p>
            <p>{booking.issue_text}</p>
            <p className="mt-2">{booking.address_text}, {booking.locality}, {booking.city}</p>
            <a href={maps} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold text-navy-800">
              Open in Google Maps
            </a>
          </div>
          {NEXT[booking.status] ? (
            <button type="button" onClick={goNext} className="inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-yellow text-lg font-bold text-navy-950">
              {NEXT_LABEL[booking.status]}
            </button>
          ) : null}
          {booking.status === "INSPECTION" ? (
            <form onSubmit={onQuote} className="rounded-2xl border border-navy-100 bg-white p-4">
              <p className="font-display font-bold">Quote</p>
              <label className="mt-3 block text-sm">Labour
                <input className="field-input" type="number" min={0} value={labour} onChange={(e) => setLabour(e.target.value)} />
              </label>
              <label className="mt-3 block text-sm">Material
                <input className="field-input" type="number" min={0} value={material} onChange={(e) => setMaterial(e.target.value)} />
              </label>
              <input className="field-input" placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
              <button className="mt-3 min-h-12 w-full rounded-xl bg-navy-950 font-semibold text-white">Send quote</button>
              <button type="button" className="mt-2 min-h-12 w-full rounded-xl border font-semibold" onClick={() => advanceJob(booking.id, "WORK_IN_PROGRESS").then(setView).catch((err) => setError(err instanceof Error ? err.message : "Status update fail."))}>
                Quote nahi — kaam start
              </button>
            </form>
          ) : null}
        </div>
      ) : null}
      <p className="mt-6 text-sm"><Link to="/electrician" className="font-semibold">Dashboard</Link></p>
    </PortalShell>
  );
}
