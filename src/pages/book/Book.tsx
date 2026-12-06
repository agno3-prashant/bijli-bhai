import { type FormEvent, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { CallCta, WhatsAppCta } from "@/components/cta/CtaLinks";
import { SiteShell } from "@/components/layout/SiteShell";
import { getCatalogueServices } from "@/data/site";
import { ELECTRICIAN_CITIES } from "@/domains/auth/types";
import { useAuth } from "@/lib/auth";
import { createBooking } from "@/services/marketplace";
import { cn } from "@/lib/utils";

const STEPS = ["Service", "Location", "Issue", "Schedule", "Contact", "Review"] as const;

export default function Book() {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const services = useMemo(() => getCatalogueServices(), []);
  const [step, setStep] = useState(0);
  const [service, setService] = useState(services[0]?.slug ?? "inspection");
  const [city, setCity] = useState<(typeof ELECTRICIAN_CITIES)[number]>("Kanpur");
  const [locality, setLocality] = useState("");
  const [pincode, setPincode] = useState("");
  const [landmark, setLandmark] = useState("");
  const [address, setAddress] = useState("");
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [issue, setIssue] = useState("");
  const [timing, setTiming] = useState<"NOW" | "SCHEDULED">("NOW");
  const [scheduled, setScheduled] = useState("");
  const [name, setName] = useState(profile?.full_name ?? "");
  const [mobile, setMobile] = useState(profile?.phone ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const selected = services.find((item) => item.slug === service);

  function locate() {
    if (!navigator.geolocation) {
      setError("Location available nahi. Address manually likhein.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        setError("");
      },
      () => setError("Location permission nahi mili. Manual address se continue karein."),
    );
  }

  async function onConfirm(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!name.trim() || !/^[6-9]\d{9}$/.test(mobile)) {
      setError("Valid naam aur 10-digit mobile zaroori hai.");
      setStep(4);
      return;
    }
    if (!address.trim() || !locality.trim()) {
      setError("Address aur locality zaroori hain.");
      setStep(1);
      return;
    }
    setBusy(true);
    try {
      const view = await createBooking({
        service_slug: service,
        issue_text: issue.trim() || "Exact problem clear nahi — inspection chahiye",
        timing,
        scheduled_for: timing === "SCHEDULED" ? new Date(scheduled).toISOString() : null,
        city,
        locality: locality.trim(),
        pincode: pincode.trim(),
        landmark: landmark.trim(),
        address_text: address.trim(),
        latitude: coords?.latitude ?? null,
        longitude: coords?.longitude ?? null,
        customer_name: name.trim(),
        customer_mobile: mobile.trim(),
      });
      navigate(`/booking/${view.booking.reference}`, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking save nahi ho saki.");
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
            Form bhar ke book karein. Call aur WhatsApp turant fallback hain — marketplace ready na ho to bhi kaam ho jata hai.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <CallCta className="w-full sm:w-auto">Call</CallCta>
            <WhatsAppCta className="w-full sm:w-auto" />
          </div>
        </div>
      </section>
      <section className="page-wrap py-8">
        <ol className="flex flex-wrap gap-2 text-xs font-semibold">
          {STEPS.map((label, index) => (
            <li key={label} className={cn("rounded-full px-3 py-1", index === step ? "bg-yellow text-navy-950" : "bg-mist text-navy-600")}>
              {index + 1}. {label}
            </li>
          ))}
        </ol>
        <form onSubmit={onConfirm} className="mt-6 rounded-2xl border border-navy-100 bg-white p-5">
          {step === 0 ? (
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
              <button
                type="button"
                onClick={() => setService("inspection")}
                className={cn("rounded-2xl border p-4 text-left", service === "inspection" ? "border-yellow bg-yellow/20" : "border-navy-100")}
              >
                <p className="font-display font-bold">Mujhe exact problem nahi pata</p>
                <p className="mt-1 text-sm text-navy-600">Electrical Inspection</p>
              </button>
            </div>
          ) : null}
          {step === 1 ? (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {ELECTRICIAN_CITIES.map((option) => (
                  <button key={option} type="button" onClick={() => setCity(option)} className={cn("rounded-full px-3 py-2 text-sm font-semibold", city === option ? "bg-navy-950 text-white" : "border border-navy-200")}>
                    {option}
                  </button>
                ))}
              </div>
              <input className="field-input" placeholder="Locality" value={locality} onChange={(e) => setLocality(e.target.value)} />
              <input className="field-input" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
              <input className="field-input" placeholder="Pincode" value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))} />
              <input className="field-input" placeholder="Landmark" value={landmark} onChange={(e) => setLandmark(e.target.value)} />
              <button type="button" onClick={locate} className="text-sm font-semibold text-navy-800">
                Location permission use karein (optional)
              </button>
              {coords ? <p className="text-xs text-navy-500">Coords saved. Exact GPS map nahi dikhate.</p> : null}
            </div>
          ) : null}
          {step === 2 ? (
            <textarea className="field-input min-h-32" placeholder="Problem simple words mein" value={issue} onChange={(e) => setIssue(e.target.value)} />
          ) : null}
          {step === 3 ? (
            <div className="space-y-3">
              <div className="flex gap-2">
                {(["NOW", "SCHEDULED"] as const).map((option) => (
                  <button key={option} type="button" onClick={() => setTiming(option)} className={cn("rounded-full px-4 py-2 text-sm font-semibold", timing === option ? "bg-yellow" : "border border-navy-200")}>
                    {option === "NOW" ? "Abhi" : "Schedule"}
                  </button>
                ))}
              </div>
              {timing === "SCHEDULED" ? (
                <input className="field-input" type="datetime-local" value={scheduled} onChange={(e) => setScheduled(e.target.value)} required />
              ) : null}
            </div>
          ) : null}
          {step === 4 ? (
            <div className="space-y-3">
              <input className="field-input" placeholder="Aapka naam" value={name} onChange={(e) => setName(e.target.value)} />
              <input className="field-input" placeholder="Mobile" inputMode="numeric" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} />
            </div>
          ) : null}
          {step === 5 ? (
            <ul className="space-y-2 text-sm text-navy-700">
              <li>{selected?.title} · {selected?.price}</li>
              <li>{city} · {locality} · {address}</li>
              <li>{timing === "NOW" ? "Abhi" : scheduled}</li>
              <li>{name} · {mobile}</li>
              <li>{issue || "Inspection"}</li>
            </ul>
          ) : null}
          {error ? <p className="mt-4 text-sm font-medium text-red-600">{error}</p> : null}
          <div className="mt-6 flex gap-3">
            {step > 0 ? (
              <button type="button" onClick={() => setStep(step - 1)} className="min-h-12 flex-1 rounded-xl border border-navy-200 font-semibold">
                Back
              </button>
            ) : null}
            {step < 5 ? (
              <button type="button" onClick={() => setStep(step + 1)} className="min-h-12 flex-1 rounded-xl bg-yellow font-semibold text-navy-950">
                Next
              </button>
            ) : (
              <button type="submit" disabled={busy} className="min-h-12 flex-1 rounded-xl bg-yellow font-semibold text-navy-950 disabled:opacity-60">
                Confirm booking
              </button>
            )}
          </div>
        </form>
        <p className="mt-6 text-sm">
          <Link to="/account/login" className="font-semibold text-navy-800">Customer login</Link>
          {" · "}
          <Link to="/" className="font-semibold text-navy-800">Home</Link>
        </p>
      </section>
    </SiteShell>
  );
}
