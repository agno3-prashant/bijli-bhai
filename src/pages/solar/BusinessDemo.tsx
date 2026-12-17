import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { pricing } from "@/config/pricing";
import { formatINR } from "@/lib/format";
import {
  LEAD_STAGES,
  loadDemo,
  resetDemo,
  saveDemo,
  type DemoState,
  type LeadStage,
} from "@/lib/demoStore";
import { downloadTextPdf } from "@/lib/quotePdf";
import { Seo } from "@/lib/seo";
import { WhatsAppPreview } from "@/components/solar/WhatsAppPreview";

type Panel =
  | "overview"
  | "leads"
  | "surveys"
  | "quote"
  | "products"
  | "reviews"
  | "campaigns"
  | "analytics"
  | "service"
  | "portal"
  | "packages"
  | "qr";

const panels: { id: Panel; label: string; status: string }[] = [
  { id: "overview", label: "Overview", status: "Sample data" },
  { id: "leads", label: "Leads", status: "Working demo" },
  { id: "surveys", label: "Surveys", status: "Working demo" },
  { id: "quote", label: "Quotation", status: "Working demo" },
  { id: "products", label: "Products", status: "Working demo" },
  { id: "reviews", label: "Reviews", status: "Working demo" },
  { id: "campaigns", label: "Campaigns", status: "Interactive preview" },
  { id: "analytics", label: "Analytics", status: "Sample data" },
  { id: "service", label: "Service / AMC", status: "Working demo" },
  { id: "portal", label: "Customer portal", status: "Interactive preview" },
  { id: "packages", label: "Packages", status: "Indicative" },
  { id: "qr", label: "QR", status: "Working demo" },
];

const metrics = [
  ["Website visitors", "1,240"],
  ["New enquiries", "36"],
  ["WhatsApp clicks", "58"],
  ["Site surveys", "11"],
  ["Pending quotations", "7"],
  ["Completed installs", "4"],
  ["Service requests", "6"],
  ["Sample conversion", "9%"],
];

export default function BusinessDemo() {
  const [panel, setPanel] = useState<Panel>("overview");
  const [state, setState] = useState<DemoState>(() => loadDemo());
  const [view, setView] = useState<"board" | "table">("board");

  useEffect(() => {
    saveDemo(state);
  }, [state]);

  const moveLead = (id: string, status: LeadStage) => {
    setState((current) => ({
      ...current,
      leads: current.leads.map((lead) => (lead.id === id ? { ...lead, status } : lead)),
    }));
  };

  return (
    <div className="min-h-screen bg-[#F4F7F5] text-[#14251C]">
      <Seo
        title="Business platform demo | Mamta Green Infra Energy"
        description="Interactive sample dashboard for the Mamta Green sales demonstration. All figures are fictional."
        path="/business-demo"
      />
      <header className="bg-[#071C32] text-white">
        <div className="bg-[#FFC107] px-4 py-2 text-center text-sm font-bold text-[#071C32]">
          Interactive Business Platform Demo — Sample Data
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#FFC107]">Mamta Green Infra Energy</p>
            <h1 className="font-hind text-2xl font-bold">Digital business demo</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="min-h-10 border border-white/30 px-3 text-sm font-bold"
              onClick={() => setState(resetDemo())}
            >
              Reset demo data
            </button>
            <Link to="/" className="inline-flex min-h-10 items-center bg-[#087F23] px-3 text-sm font-bold">
              Public website
            </Link>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-4 lg:grid-cols-[220px_1fr]">
        <nav className="flex gap-2 overflow-x-auto lg:flex-col" aria-label="Demo sections">
          {panels.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`min-h-10 shrink-0 px-3 text-left text-sm font-semibold lg:w-full ${panel === item.id ? "bg-[#087F23] text-white" : "bg-white"}`}
              onClick={() => setPanel(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <section className="min-w-0 bg-white p-4 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#087F23]">
            {panels.find((item) => item.id === panel)?.status} · local browser storage, not a live CRM
          </p>
          {panel === "overview" ? <Overview /> : null}
          {panel === "leads" ? <Leads state={state} view={view} setView={setView} moveLead={moveLead} /> : null}
          {panel === "surveys" ? <Surveys state={state} setState={setState} /> : null}
          {panel === "quote" ? <Quote /> : null}
          {panel === "products" ? <Products state={state} setState={setState} /> : null}
          {panel === "reviews" ? <Reviews state={state} setState={setState} /> : null}
          {panel === "campaigns" ? <Campaigns /> : null}
          {panel === "analytics" ? <Analytics /> : null}
          {panel === "service" ? <Service state={state} setState={setState} /> : null}
          {panel === "portal" ? <Portal /> : null}
          {panel === "packages" ? <Packages /> : null}
          {panel === "qr" ? <QrCard /> : null}
        </section>
      </div>
      <WhatsAppPreview />
    </div>
  );
}

function Overview() {
  return (
    <div>
      <h2 className="mt-2 font-hind text-3xl font-bold">Business का sample हिसाब</h2>
      <p className="mt-2 max-w-2xl text-sm text-[#64748B]">ये आंकड़े काल्पनिक हैं। Live analytics production integration के बाद ही आएंगे।</p>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metrics.map(([label, value]) => (
          <article key={label} className="border border-black/10 p-4">
            <p className="text-xs text-[#64748B]">{label}</p>
            <p className="mt-1 font-hind text-2xl font-bold">{value}</p>
            <p className="text-[11px] font-bold uppercase text-[#FFC107]">Sample</p>
          </article>
        ))}
      </div>
      <div className="mt-6 grid gap-2">
        <p className="text-sm font-semibold">Sample locality demand</p>
        {[
          ["Barra", "78%"],
          ["Damodar Nagar", "54%"],
          ["Naubasta", "40%"],
          ["Kanpur South", "28%"],
        ].map(([name, width]) => (
          <div key={name} className="grid grid-cols-[140px_1fr] items-center gap-3 text-sm">
            <span>{name}</span>
            <span className="h-3 bg-[#E7F5EA]"><span className="block h-3 bg-[#087F23]" style={{ width }} /></span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Leads({
  state,
  view,
  setView,
  moveLead,
}: {
  state: DemoState;
  view: "board" | "table";
  setView: (view: "board" | "table") => void;
  moveLead: (id: string, status: LeadStage) => void;
}) {
  return (
    <div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-hind text-3xl font-bold">कोई enquiry छूटे नहीं</h2>
        <div className="flex gap-2">
          <button type="button" className={`min-h-10 px-3 text-sm font-bold ${view === "board" ? "bg-[#071C32] text-white" : "border"}`} onClick={() => setView("board")}>Board</button>
          <button type="button" className={`min-h-10 px-3 text-sm font-bold ${view === "table" ? "bg-[#071C32] text-white" : "border"}`} onClick={() => setView("table")}>Table</button>
        </div>
      </div>
      {view === "table" ? (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b text-xs uppercase text-[#64748B]">
                <th className="py-2">Name</th><th>Phone</th><th>Locality</th><th>Bill</th><th>System</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {state.leads.map((lead) => (
                <tr key={lead.id} className="border-b">
                  <td className="py-2 font-semibold">{lead.name}</td>
                  <td>{lead.phone}</td>
                  <td>{lead.locality}</td>
                  <td>{formatINR(lead.bill)}</td>
                  <td>{lead.system} · {lead.kw}</td>
                  <td>
                    <select className="border px-2 py-1" value={lead.status} onChange={(event) => moveLead(lead.id, event.target.value as LeadStage)}>
                      {LEAD_STAGES.map((stage) => <option key={stage.id} value={stage.id}>{stage.label}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {LEAD_STAGES.map((stage) => (
            <div key={stage.id} className="w-64 shrink-0 bg-[#F6FAF7] p-3">
              <p className="text-xs font-bold uppercase tracking-[0.12em]">{stage.label}</p>
              <div className="mt-3 space-y-2">
                {state.leads.filter((lead) => lead.status === stage.id).map((lead) => (
                  <article key={lead.id} className="bg-white p-3 text-sm shadow-sm">
                    <p className="font-bold">{lead.name}</p>
                    <p className="text-[#64748B]">{lead.locality} · {lead.phone}</p>
                    <p className="mt-1">{lead.system} · {formatINR(lead.bill)}</p>
                    <p className="mt-1 text-xs">{lead.notes}</p>
                    <label className="mt-2 block text-xs font-semibold">
                      Move
                      <select className="mt-1 w-full border px-2 py-1" value={lead.status} onChange={(event) => moveLead(lead.id, event.target.value as LeadStage)}>
                        {LEAD_STAGES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                      </select>
                    </label>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Surveys({ state, setState }: { state: DemoState; setState: (value: DemoState) => void }) {
  return (
    <div>
      <h2 className="mt-2 font-hind text-3xl font-bold">Site survey</h2>
      <ul className="mt-4 space-y-3">
        {state.surveys.map((survey) => (
          <li key={survey.id} className="border border-black/10 p-4 text-sm">
            <p className="font-bold">{survey.lead}</p>
            <p className="text-[#64748B]">{survey.when} · {survey.technician}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              <select
                className="border px-2 py-2"
                value={survey.status}
                onChange={(event) => setState({
                  ...state,
                  surveys: state.surveys.map((item) => item.id === survey.id ? { ...item, status: event.target.value as DemoState["surveys"][number]["status"] } : item),
                })}
              >
                <option>Requested</option>
                <option>Scheduled</option>
                <option>Done</option>
              </select>
              <input
                className="border px-2 py-2"
                value={survey.roofSqft}
                placeholder="Roof sq ft"
                onChange={(event) => setState({
                  ...state,
                  surveys: state.surveys.map((item) => item.id === survey.id ? { ...item, roofSqft: event.target.value } : item),
                })}
              />
              <input
                className="border px-2 py-2"
                value={survey.notes}
                onChange={(event) => setState({
                  ...state,
                  surveys: state.surveys.map((item) => item.id === survey.id ? { ...item, notes: event.target.value } : item),
                })}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Quote() {
  const [form, setForm] = useState({
    customer: "Sample — Anita",
    system: "On-grid",
    kw: "3",
    panels: "90000",
    inverter: "45000",
    battery: "0",
    structure: "18000",
    install: "22000",
    services: "5000",
    tax: "18",
    discount: "0",
    validity: "15 days",
  });
  const numbers = useMemo(() => {
    const base = ["panels", "inverter", "battery", "structure", "install", "services"].reduce((sum, key) => sum + Number(form[key as keyof typeof form] || 0), 0);
    const afterDiscount = Math.max(0, base - Number(form.discount || 0));
    const tax = afterDiscount * (Number(form.tax || 0) / 100);
    return { base, tax, total: afterDiscount + tax };
  }, [form]);
  const set = (key: keyof typeof form) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };
  const download = () => {
    downloadTextPdf("Mamta-Green-Demo-Quotation.pdf", [
      "DEMO QUOTATION - NOT A COMMERCIAL OFFER",
      "Mamta Green Infra Energy",
      "Plot No. 436, Damodar Nagar, Barra, Kanpur",
      `Customer: ${form.customer}`,
      `System: ${form.system}  Capacity: ${form.kw} kW`,
      `Panels: Rs ${form.panels}`,
      `Inverter: Rs ${form.inverter}`,
      `Battery: Rs ${form.battery}`,
      `Structure: Rs ${form.structure}`,
      `Installation: Rs ${form.install}`,
      `Other services: Rs ${form.services}`,
      `Discount: Rs ${form.discount}`,
      `Tax ${form.tax}%: Rs ${Math.round(numbers.tax)}`,
      `Total sample amount: Rs ${Math.round(numbers.total)}`,
      `Validity: ${form.validity}`,
      "Sample amounts are editable and are not confirmed prices.",
      "A site survey is required before any commercial offer.",
    ]);
  };
  return (
    <div>
      <h2 className="mt-2 font-hind text-3xl font-bold">Sample quotation</h2>
      <p className="mt-2 text-sm text-[#64748B]">Amounts are editable samples. They are not the client’s price list.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold">Customer<input className="mt-1 w-full border px-2 py-2" value={form.customer} onChange={set("customer")} /></label>
        <label className="text-sm font-semibold">System
          <select className="mt-1 w-full border px-2 py-2" value={form.system} onChange={set("system")}>
            <option>On-grid</option><option>Hybrid</option><option>Off-grid</option>
          </select>
        </label>
        {(["kw", "panels", "inverter", "battery", "structure", "install", "services", "discount", "tax", "validity"] as const).map((key) => (
          <label key={key} className="text-sm font-semibold capitalize">{key}
            <input className="mt-1 w-full border px-2 py-2" value={form[key]} onChange={set(key)} />
          </label>
        ))}
      </div>
      <p className="mt-4 font-hind text-3xl font-bold">{formatINR(numbers.total)}</p>
      <p className="text-xs font-bold uppercase text-[#B45309]">DEMO QUOTATION — NOT A COMMERCIAL OFFER</p>
      <button type="button" className="mt-4 min-h-11 bg-[#087F23] px-4 text-sm font-bold text-white" onClick={download}>Download sample PDF</button>
    </div>
  );
}

function Products({ state, setState }: { state: DemoState; setState: (value: DemoState) => void }) {
  const [name, setName] = useState("Sample mounting kit");
  return (
    <div>
      <h2 className="mt-2 font-hind text-3xl font-bold">Catalogue, without code</h2>
      <ul className="mt-4 space-y-3">
        {state.products.map((product) => (
          <li key={product.id} className="grid gap-2 border border-black/10 p-3 sm:grid-cols-[1fr_auto]">
            <div>
              <input className="w-full border px-2 py-1 font-semibold" value={product.name} onChange={(event) => setState({ ...state, products: state.products.map((item) => item.id === product.id ? { ...item, name: event.target.value } : item) })} />
              <textarea className="mt-2 w-full border px-2 py-1 text-sm" value={product.summary} onChange={(event) => setState({ ...state, products: state.products.map((item) => item.id === product.id ? { ...item, summary: event.target.value } : item) })} />
            </div>
            <div className="flex flex-col gap-2">
              <button type="button" className="min-h-10 border px-3 text-sm font-bold" onClick={() => setState({ ...state, products: state.products.map((item) => item.id === product.id ? { ...item, featured: !item.featured, availability: item.featured ? "Enquiry" : "Featured" } : item) })}>
                {product.featured ? "Featured" : "Mark featured"}
              </button>
              <button type="button" className="min-h-10 text-sm text-red-700" onClick={() => setState({ ...state, products: state.products.filter((item) => item.id !== product.id) })}>Remove sample</button>
            </div>
          </li>
        ))}
      </ul>
      <form className="mt-4 flex flex-wrap gap-2" onSubmit={(event) => {
        event.preventDefault();
        setState({ ...state, products: [...state.products, { id: `P-${Date.now()}`, name, summary: "Added in the demo. Not live inventory.", availability: "Enquiry", featured: false }] });
      }}>
        <input className="min-h-11 flex-1 border px-3" value={name} onChange={(event) => setName(event.target.value)} />
        <button className="min-h-11 bg-[#071C32] px-4 text-sm font-bold text-white" type="submit">Add sample product</button>
      </form>
    </div>
  );
}

function Reviews({ state, setState }: { state: DemoState; setState: (value: DemoState) => void }) {
  return (
    <div>
      <h2 className="mt-2 font-hind text-3xl font-bold">Review approval</h2>
      <ul className="mt-4 space-y-3">
        {state.reviews.map((review) => (
          <li key={review.id} className="border border-black/10 p-4 text-sm">
            <p className="text-xs font-bold uppercase text-[#B45309]">Sample Review — Demo Content · {review.status}</p>
            <p className="mt-2 font-semibold">{review.name}</p>
            <p className="mt-1">{review.text}</p>
            <div className="mt-3 flex gap-2">
              {(["Pending", "Approved", "Rejected"] as const).map((status) => (
                <button key={status} type="button" className="min-h-9 border px-2 text-xs font-bold" onClick={() => setState({ ...state, reviews: state.reviews.map((item) => item.id === review.id ? { ...item, status } : item) })}>{status}</button>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Campaigns() {
  const items = ["Summer Solar", "Festive Solar", "Residential awareness", "Commercial consultation", "Battery upgrade"];
  return (
    <div>
      <h2 className="mt-2 font-hind text-3xl font-bold">Campaign preview</h2>
      <p className="mt-2 text-sm text-[#64748B]">Sample creatives only. No discount is live. WhatsApp campaign links stay in preview mode.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <article key={item} className="bg-[#063D25] p-5 text-white">
            <p className="text-[11px] font-bold uppercase text-[#FFC107]">Sample campaign</p>
            <h3 className="mt-2 font-hind text-2xl font-bold">{item}</h3>
            <Link to="/#campaigns" className="mt-4 inline-flex text-sm font-bold text-[#FFC107]">See on the website</Link>
          </article>
        ))}
      </div>
    </div>
  );
}

function Analytics() {
  const rows = [
    ["Organic search", 46],
    ["WhatsApp share", 22],
    ["Direct", 18],
    ["QR / offline", 14],
  ];
  return (
    <div>
      <h2 className="mt-2 font-hind text-3xl font-bold">Sample analytics</h2>
      <p className="mt-2 text-sm text-[#64748B]">Not connected to Google Analytics. Mobile 71% · Desktop 29% is a labelled sample split.</p>
      <ul className="mt-4 space-y-3">
        {rows.map(([label, value]) => (
          <li key={String(label)}>
            <div className="flex justify-between text-sm"><span>{label}</span><span>{value}%</span></div>
            <div className="mt-1 h-3 bg-[#E7F5EA]"><div className="h-3 bg-[#087F23]" style={{ width: `${value}%` }} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Service({ state, setState }: { state: DemoState; setState: (value: DemoState) => void }) {
  return (
    <div>
      <h2 className="mt-2 font-hind text-3xl font-bold">Service और AMC</h2>
      <ul className="mt-4 space-y-2">
        {state.tickets.map((ticket) => (
          <li key={ticket.id} className="flex flex-wrap items-center justify-between gap-2 border border-black/10 p-3 text-sm">
            <span><strong>{ticket.kind}</strong> · {ticket.customer} · {ticket.technician}</span>
            <select value={ticket.status} onChange={(event) => setState({ ...state, tickets: state.tickets.map((item) => item.id === ticket.id ? { ...item, status: event.target.value as DemoState["tickets"][number]["status"] } : item) })}>
              <option>Open</option><option>Assigned</option><option>Done</option>
            </select>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Portal() {
  return (
    <div>
      <h2 className="mt-2 font-hind text-3xl font-bold">Customer portal preview</h2>
      <p className="mt-2 max-w-2xl text-sm text-[#64748B]">कोई login नहीं है। Production में secure authentication और database चाहिए। नीचे का कार्ड sample customer का है।</p>
      <article className="mt-4 max-w-xl border border-black/10 p-5">
        <p className="text-xs font-bold uppercase text-[#B45309]">Sample customer · not a real account</p>
        <h3 className="mt-2 font-hind text-2xl font-bold">Installation: survey done</h3>
        <ul className="mt-3 space-y-1 text-sm">
          <li>Quotation history: 1 demo PDF</li>
          <li>System: on-grid, capacity not confirmed</li>
          <li>AMC: not started</li>
          <li>Support: the three published phone numbers</li>
        </ul>
      </article>
    </div>
  );
}

function Packages() {
  return (
    <div>
      <h2 className="mt-2 font-hind text-3xl font-bold">Indicative packages</h2>
      <p className="mt-2 text-sm text-[#64748B]">{pricing.note.hi}</p>
      <div className="mt-4 grid gap-3 lg:grid-cols-3">
        {pricing.packages.map((item) => (
          <article key={item.id} className={`border p-4 ${item.recommended ? "border-[#087F23] bg-[#F6FAF7]" : "border-black/10"}`}>
            {item.recommended ? <p className="text-xs font-bold uppercase text-[#087F23]">Recommended</p> : null}
            <h3 className="mt-1 font-hind text-2xl font-bold">{item.name}</h3>
            <p className="mt-2 font-hind text-3xl font-bold">{formatINR(item.price)}</p>
            <p className="mt-2 text-sm">{item.positioning.hi}</p>
            <ul className="mt-3 space-y-1 text-sm text-[#64748B]">
              {item.includes.map((line) => <li key={line.en}>{line.hi}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <ul className="mt-4 text-sm">
        {pricing.milestones.map((item) => <li key={item.share}>{item.share} — {item.hi}</li>)}
      </ul>
    </div>
  );
}

function QrCard() {
  const target = typeof window === "undefined" ? "/contact" : `${window.location.origin}/contact`;
  return (
    <div>
      <h2 className="mt-2 font-hind text-3xl font-bold">QR, offline से website तक</h2>
      <p className="mt-2 max-w-2xl text-sm text-[#64748B]">Visiting card, banner, brochure, sticker, invoice और poster पर enquiry QR बैठ सकता है। नीचे वाला कोड contact page खोलता है।</p>
      <img className="mt-4 h-48 w-48 border border-black/10 bg-white p-2" src="/images/brand/enquiry-qr.svg" alt="QR code for the Mamta Green contact page" />
      <p className="mt-2 break-all text-xs text-[#64748B]">{target}</p>
    </div>
  );
}
