import { type FormEvent, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { CallCta, WhatsAppCta } from "@/components/cta/CtaLinks";
import { SiteShell } from "@/components/layout/SiteShell";
import { getCatalogueServices } from "@/data/site";
import { ELECTRICIAN_CITIES } from "@/domains/auth/types";
import { useAuth } from "@/lib/auth";
import { openWhatsApp, visitRequestMessage } from "@/lib/contact";
import { createBooking } from "@/services/marketplace";
import { cn } from "@/lib/utils";

export default function Book() {
  const { profile } = useAuth();
  const services = useMemo(() => getCatalogueServices(), []);
  const [service, setService] = useState(services[0]?.slug ?? "inspection");
  const [city, setCity] = useState<(typeof ELECTRICIAN_CITIES)[number]>("Kanpur");
  const [locality, setLocality] = useState("");
  const [address, setAddress] = useState("");
  const [issue, setIssue] = useState("");
  const [name, setName] = useState(profile?.full_name ?? "");
  const [mobile, setMobile] = useState(profile?.phone ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState("");
  const [reference, setReference] = useState("");
  const selected = services.find((item) => item.slug === service);

  async function onConfirm(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!name.trim() || !/^[6-9]\d{9}$/.test(mobile)) {
      setError("Valid naam aur 10-digit mobile zaroori hai.");
      return;
    }
    if (!address.trim() || !locality.trim()) {
      setError("Address aur locality zaroori hain.");
      return;
    }

    const message = visitRequestMessage({
      name,
      mobile,
      area: `${city}, ${locality.trim()}`,
      address,
      problem: `${selected?.title ?? service}${issue.trim() ? ` — ${issue.trim()}` : ""}`,
    });
    setWhatsappLink(openWhatsApp(message));

    setBusy(true);
    try {
      const view = await createBooking({
        service_slug: service,
        issue_text: issue.trim() || "Exact problem clear nahi — inspection chahiye",
        timing: "NOW",
        city,
        locality: locality.trim(),
        pincode: "",
        landmark: "",
        address_text: address.trim(),
        customer_name: name.trim(),
        customer_mobile: mobile.trim(),
      });
      setReference(view.booking.reference);
    } catch {
      setReference("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <SiteShell>
      <section className="bg-navy-950 py-10 text-white">
        <div className="page-wrap">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-yellow">Book electrician</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">Electrician Bulayein</h1>
          <p className="mt-3 max-w-xl text-white/70">
            Naam, mobile aur address yahin likhein. Submit par yahi details WhatsApp message mein khulengi.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <CallCta className="w-full sm:w-auto">Call</CallCta>
            <WhatsAppCta className="w-full sm:w-auto" />
          </div>
        </div>
      </section>
      <section className="page-wrap py-8">
        <form onSubmit={onConfirm} className="rounded-2xl border border-navy-100 bg-white p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setService(item.slug)}
                className={cn("rounded-2xl border p-4 text-left", service === item.slug ? "border-yellow bg-yellow/20" : "border-navy-100")}
              >
                <p className="font-display font-bold">{item.title}</p>
                <p className="mt-1 text-sm text-navy-600">{item.price}</p>
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {ELECTRICIAN_CITIES.map((option) => (
              <button key={option} type="button" onClick={() => setCity(option)} className={cn("rounded-full px-3 py-2 text-sm font-semibold", city === option ? "bg-navy-950 text-white" : "border border-navy-200")}>
                {option}
              </button>
            ))}
          </div>

          <label className="mt-4 block">
            <span className="field-label">Locality</span>
            <input className="field-input" value={locality} onChange={(e) => setLocality(e.target.value)} placeholder="Swaroop Nagar, Civil Lines…" />
          </label>
          <label className="mt-4 block">
            <span className="field-label">Address</span>
            <input className="field-input" autoComplete="street-address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House, street" />
          </label>
          <label className="mt-4 block">
            <span className="field-label">Problem</span>
            <textarea className="field-input min-h-24" value={issue} onChange={(e) => setIssue(e.target.value)} placeholder="Problem simple words mein" />
          </label>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="field-label">Aapka naam</span>
              <input className="field-input" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="block">
              <span className="field-label">Mobile</span>
              <input className="field-input" inputMode="numeric" autoComplete="tel" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit mobile" />
            </label>
          </div>

          {error ? <p className="mt-4 text-sm font-medium text-red-600">{error}</p> : null}
          <button type="submit" disabled={busy} className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-yellow font-semibold text-navy-950 disabled:opacity-60">
            WhatsApp par details bhejein
          </button>
          {whatsappLink ? (
            <p className="mt-3 text-sm text-navy-700">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy-950 underline">
                WhatsApp nahi khula? Message dubara kholein
              </a>
              {reference ? (
                <>
                  {" · "}
                  <Link to={`/booking/${reference}`} className="font-semibold">
                    Booking {reference}
                  </Link>
                </>
              ) : null}
            </p>
          ) : null}
        </form>
        <p className="mt-6 text-sm">
          <Link to="/" className="font-semibold text-navy-800">Home</Link>
        </p>
      </section>
    </SiteShell>
  );
}
