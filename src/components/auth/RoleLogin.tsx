import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "@/lib/auth";
import { isLocalMarketplace, LOCAL_DEMO_ACCOUNTS, LOCAL_DEMO_PASSWORD, marketplaceSignIn, marketplaceSignUp } from "@/services/marketplace";

export function RoleLogin({
  role,
  title,
  subtitle,
}: {
  role: "customer" | "electrician" | "admin";
  title: string;
  subtitle: string;
}) {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);
  const { refresh } = useAuth();
  const demo = LOCAL_DEMO_ACCOUNTS.find((item) => item.role === role);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setInfo("");
    setBusy(true);
    try {
      if (mode === "in") {
        await marketplaceSignIn(email.trim(), password);
        await refresh();
      } else {
        if (role === "admin") throw new Error("Admin account client se nahi ban sakta.");
        await marketplaceSignUp({
          email: email.trim(),
          password,
          full_name: fullName.trim(),
          phone: phone.trim(),
        });
        await refresh();
        setInfo("Account ready hai. Login ho gaya to dashboard khulega.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login fail ho gaya.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-500">{role}</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold">{title}</h1>
      <p className="mt-2 text-sm text-navy-600">{subtitle}</p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-2xl border border-navy-100 bg-white p-5">
        {mode === "up" ? (
          <>
            <label className="block">
              <span className="field-label">Full name</span>
              <input className="field-input" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </label>
            <label className="block">
              <span className="field-label">Phone</span>
              <input
                className="field-input"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                required
              />
            </label>
          </>
        ) : null}
        <label className="block">
          <span className="field-label">Email</span>
          <input className="field-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label className="block">
          <span className="field-label">Password</span>
          <input className="field-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
        </label>
        {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
        {info ? <p className="text-sm font-medium text-navy-700">{info}</p> : null}
        <button type="submit" disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-yellow font-semibold text-navy-950 disabled:opacity-60">
          {mode === "in" ? "Login" : "Account banao"}
        </button>
        {role !== "admin" ? (
          <button type="button" className="w-full text-sm font-semibold text-navy-700" onClick={() => setMode(mode === "in" ? "up" : "in")}>
            {mode === "in" ? "Naya account?" : "Pehle se account hai?"}
          </button>
        ) : null}
      </form>
      {isLocalMarketplace() && demo ? (
        <div className="mt-4 rounded-2xl border border-dashed border-navy-200 bg-white p-4 text-sm">
          <p className="font-semibold text-navy-800">Local demo login</p>
          <p className="mt-1 text-navy-600">{demo.email}</p>
          <p className="text-navy-600">{LOCAL_DEMO_PASSWORD}</p>
          <button
            type="button"
            className="mt-3 font-semibold text-navy-800"
            onClick={() => {
              setEmail(demo.email);
              setPassword(LOCAL_DEMO_PASSWORD);
            }}
          >
            Fill demo credentials
          </button>
        </div>
      ) : null}
      <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
        <Link to="/account/login">Customer</Link>
        <Link to="/electrician/login">Electrician</Link>
        {isLocalMarketplace() ? <Link to="/admin/login">Admin</Link> : null}
        <Link to="/">Home</Link>
      </div>
    </div>
  );
}
