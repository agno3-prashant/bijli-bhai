import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { CallCta, WhatsAppCta } from "@/components/cta/CtaLinks";
import { SiteShell } from "@/components/layout/SiteShell";
import { DISPATCH_V1 } from "@/domains/dispatch/config";
import { BOOKING_STATUS_LABEL, type BookingView } from "@/domains/booking/types";
import { CALL_HREF, DEFAULT_WHATSAPP_HREF } from "@/lib/contact";
import { approveQuote, cancelBooking, getBooking, rememberedMobile, subscribeMarketplace } from "@/services/marketplace";

export default function BookingStatus() {
  const { reference = "" } = useParams();
  const [view, setView] = useState<BookingView | null>(null);
  const [error, setError] = useState("");
  const [reason, setReason] = useState("Customer ne cancel kiya");
  const guestMobile = rememberedMobile(reference);

  useEffect(() => {
    const previous = document.title;
    const robots = document.querySelector('meta[name="robots"]');
    const previousRobots = robots?.getAttribute("content") ?? "";
    document.title = `Booking ${reference} | BijliBhai`;
    robots?.setAttribute("content", "noindex,nofollow");
    return () => {
      document.title = previous;
      robots?.setAttribute("content", previousRobots);
    };
  }, [reference]);

  useEffect(() => {
    let timer: number | undefined;
    let stopped = false;
    const load = () => {
      getBooking(reference, guestMobile)
        .then((next) => {
          setView(next);
          setError("");
        })
        .catch((err) => {
          const message = err instanceof Error ? err.message : "Booking nahi mili.";
          setError(message);
          if (/ready nahi|Call ya WhatsApp/i.test(message)) stopped = true;
        });
    };
    load();
    const unsub = subscribeMarketplace(load);
    timer = window.setInterval(() => {
      if (!stopped) load();
    }, DISPATCH_V1.offer_timeout_seconds * 500);
    return () => {
      unsub();
      window.clearInterval(timer);
    };
  }, [guestMobile, reference]);

  const booking = view?.booking;
  const searching = booking && ["REQUESTED", "SEARCHING", "OFFERED"].includes(booking.status);

  return (
    <SiteShell>
      <section className="bg-navy-950 py-10 text-white">
        <div className="page-wrap">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-yellow">{reference}</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
            {booking ? BOOKING_STATUS_LABEL[booking.status] : "Booking"}
          </h1>
          {searching ? (
            <p className="mt-4 text-lg text-white/70">Electrician dhoondh rahe hain… Fake map nahi.</p>
          ) : null}
        </div>
      </section>
      <section className="page-wrap space-y-4 py-8">
        {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
        {view?.electrician ? (
          <div className="rounded-2xl border border-navy-100 bg-white p-5">
            <p className="text-xs font-semibold uppercase text-navy-500">Assigned electrician</p>
            <p className="mt-1 font-display text-2xl font-bold">{view.electrician.display_name}</p>
            <p className="text-sm text-navy-600">
              Rating {view.electrician.average_rating ?? "—"} · {view.electrician.completed_jobs_count} jobs
            </p>
          </div>
        ) : null}
        {booking?.status === "NO_ELECTRICIAN_FOUND" ? (
          <div className="rounded-2xl bg-yellow/20 p-5">
            <p className="font-display text-xl font-bold">Abhi nearby electrician available nahi mila.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Link to="/book" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-navy-950 px-5 font-semibold text-white">
                Try Again
              </Link>
              <CallCta>Call BijliBhai</CallCta>
              <WhatsAppCta />
            </div>
          </div>
        ) : null}
        {view?.quote && view.quote.status === "PENDING" ? (
          <div className="rounded-2xl border border-navy-100 bg-white p-5">
            <p className="font-display text-lg font-bold">Estimate</p>
            <p className="mt-2 text-sm">Labour ₹{view.quote.labour_amount} · Material ₹{view.quote.material_amount}</p>
            <p className="font-semibold">Total ₹{view.quote.total_amount}</p>
            <button
              type="button"
              className="mt-4 min-h-12 rounded-xl bg-yellow px-5 font-semibold text-navy-950"
              onClick={() =>
                approveQuote(view.quote!.id, guestMobile ?? view.booking.customer_mobile ?? undefined)
                  .then(setView)
                  .catch((err) => setError(err.message))
              }
            >
              Estimate approve karein
            </button>
          </div>
        ) : null}
        {booking?.status === "COMPLETED" ? (
          <Link
            to={`/review?booking=${booking.reference}`}
            className="inline-flex min-h-12 items-center rounded-xl bg-yellow px-5 font-semibold text-navy-950"
          >
            Service kaisi lagi?
          </Link>
        ) : null}
        {booking && !["COMPLETED", "CANCELLED"].includes(booking.status) ? (
          <div className="rounded-2xl border border-navy-100 bg-white p-5">
            <p className="font-display font-bold">Cancel request</p>
            <input className="field-input" value={reason} onChange={(e) => setReason(e.target.value)} />
            <button
              type="button"
              className="mt-3 min-h-12 rounded-xl border border-navy-200 px-5 font-semibold"
              onClick={() =>
                cancelBooking(booking.id, reason, guestMobile ?? booking.customer_mobile ?? undefined)
                  .then(setView)
                  .catch((err) => setError(err.message))
              }
            >
              Cancel
            </button>
          </div>
        ) : null}
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={CALL_HREF} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-yellow px-5 font-semibold text-navy-950">
            Call Support
          </a>
          <a href={DEFAULT_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#25D366] px-5 font-semibold text-white">
            WhatsApp Support
          </a>
        </div>
        {booking ? (
          <p className="text-sm text-navy-600">
            {booking.city} · {booking.locality} · {booking.timing}
          </p>
        ) : null}
      </section>
    </SiteShell>
  );
}
