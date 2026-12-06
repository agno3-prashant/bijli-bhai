import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { PortalShell } from "@/components/electrician/PortalShell";
import { canGoOnline, type ElectricianJob } from "@/domains/auth/types";
import type { BookingOffer, BookingRecord } from "@/domains/booking/types";
import { DISPATCH_V1 } from "@/domains/dispatch/config";
import { getCatalogueServices } from "@/data/site";
import { useAuth } from "@/lib/auth";
import { listElectricianJobs, setAvailability } from "@/services/electricianService";
import { acceptOffer, declineOffer, listPendingOffers, subscribeMarketplace } from "@/services/marketplace";

function todayStart() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

export default function ElectricianDashboard() {
  const { electrician, refresh } = useAuth();
  const [jobs, setJobs] = useState<ElectricianJob[]>([]);
  const [offers, setOffers] = useState<Array<BookingOffer & { booking: BookingRecord }>>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const services = getCatalogueServices();

  useEffect(() => {
    if (!electrician) return;
    const load = () => {
      listElectricianJobs(electrician.id).then(setJobs).catch(() => setJobs([]));
      listPendingOffers().then(setOffers).catch(() => setOffers([]));
    };
    load();
    const unsub = subscribeMarketplace(load);
    const timer = window.setInterval(load, 5000);
    return () => {
      unsub();
      window.clearInterval(timer);
    };
  }, [electrician]);

  const todaysJobs = useMemo(() => {
    const start = todayStart().getTime();
    return jobs.filter((job) => {
      if (!job.assigned_at) return false;
      return new Date(job.assigned_at).getTime() >= start;
    });
  }, [jobs]);

  const completed = jobs.filter((job) => job.assignment_status === "COMPLETED");
  const current = jobs.find(
    (job) => job.id === electrician?.current_job_id || job.assignment_status === "ACTIVE",
  );
  const eligible = canGoOnline(electrician);
  const online = electrician?.availability_status === "ONLINE";

  async function toggleAvailability() {
    if (!electrician) return;
    setError("");
    setBusy(true);
    try {
      await setAvailability(online ? "OFFLINE" : "ONLINE");
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Availability update fail.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <PortalShell title="Electrician dashboard">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-500">
        Electrician portal
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold">
        {electrician?.display_name ?? "Electrician"}
      </h1>
      <p className="mt-1 text-sm text-navy-600">
        {electrician?.city}
        {electrician?.locality ? ` · ${electrician.locality}` : ""}
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-navy-100 bg-white p-4">
          <p className="text-xs font-semibold uppercase text-navy-500">Verification</p>
          <p className="mt-1 font-display text-xl font-bold">
            {electrician?.verification_status}
          </p>
          <p className="mt-1 text-sm text-navy-600">
            {electrician?.active ? "Active" : "Not active"}
          </p>
        </div>
        <div className="rounded-2xl border border-navy-100 bg-white p-4">
          <p className="text-xs font-semibold uppercase text-navy-500">Rating</p>
          <p className="mt-1 font-display text-xl font-bold">
            {electrician?.average_rating ?? "—"}
          </p>
          <p className="mt-1 text-sm text-navy-600">
            {electrician?.completed_jobs_count ?? 0} completed jobs
          </p>
        </div>
      </div>

      <section className="mt-6 rounded-2xl bg-navy-950 p-5 text-white">
        <p className="text-sm text-white/70">Availability</p>
        <p className="mt-1 font-display text-2xl font-bold">
          {electrician?.availability_status}
        </p>
        <button
          type="button"
          disabled={busy || (!online && !eligible)}
          onClick={toggleAvailability}
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-yellow text-base font-bold text-navy-950 disabled:opacity-50 sm:w-auto sm:px-8"
        >
          {online ? "Go Offline" : "Go Online"}
        </button>
        {!eligible && !online ? (
          <p className="mt-3 text-sm text-white/70">
            Online tabhi when VERIFIED + active, aur koi current job nahi.
          </p>
        ) : null}
        {error ? <p className="mt-3 text-sm text-red-300">{error}</p> : null}
      </section>

      {offers.length ? (
        <section className="mt-6 rounded-2xl border-2 border-yellow bg-white p-5" role="alertdialog" aria-label="Incoming job">
          <h2 className="font-display text-lg font-bold">Incoming job</h2>
          {offers.map((offer) => {
            const service = services.find((item) => item.slug === offer.booking.service_slug);
            return (
              <div key={offer.id} className="mt-3 border-t border-navy-100 pt-3">
                <p className="font-semibold">{service?.title ?? offer.booking.service_slug}</p>
                <p className="text-sm text-navy-600">
                  {offer.booking.locality}, {offer.booking.city}
                  {offer.distance_km ? ` · ~${offer.distance_km} km` : ""}
                </p>
                <p className="text-sm">{offer.booking.issue_text}</p>
                <p className="text-sm text-navy-500">{offer.booking.timing} · labour {service?.price}</p>
                <p className="text-xs text-navy-500">Offer {DISPATCH_V1.offer_timeout_seconds}s window</p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    className="min-h-12 flex-1 rounded-xl bg-yellow font-bold text-navy-950"
                    onClick={() => acceptOffer(offer.id).catch((err) => setError(err.message)).then(() => refresh())}
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    className="min-h-12 flex-1 rounded-xl border font-semibold"
                    onClick={() => declineOffer(offer.id, "Busy").catch((err) => setError(err.message))}
                  >
                    Decline
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      ) : null}

      <section className="mt-6 rounded-2xl border border-navy-100 bg-white p-5">
        <h2 className="font-display text-lg font-bold">Current job</h2>
        {current ? (
          <p className="mt-2 text-sm text-navy-700">
            <Link to={`/electrician/job/${current.reference}`} className="font-semibold">
              {current.reference}
            </Link>{" "}
            · {current.service_slug} · {current.city ?? ""} {current.locality ?? ""}
          </p>
        ) : (
          <p className="mt-2 text-sm text-navy-600">Abhi koi assigned job nahi.</p>
        )}
      </section>

      <section className="mt-4 rounded-2xl border border-navy-100 bg-white p-5">
        <h2 className="font-display text-lg font-bold">Aaj ki jobs</h2>
        {todaysJobs.length === 0 ? (
          <p className="mt-2 text-sm text-navy-600">Aaj koi job nahi.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {todaysJobs.map((job) => (
              <li key={job.id}>
                {job.reference} · {job.service_slug} · {job.status}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-4 rounded-2xl border border-navy-100 bg-white p-5">
        <h2 className="font-display text-lg font-bold">Completed</h2>
        <p className="mt-2 text-sm text-navy-600">
          {completed.length} jobs is list mein. Fake earnings nahi dikhate.
        </p>
      </section>

      <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
        <Link to="/electrician/profile" className="text-navy-800">
          Profile edit
        </Link>
        <Link to="/" className="text-navy-800">
          Public site
        </Link>
      </div>
    </PortalShell>
  );
}
