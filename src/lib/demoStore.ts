export type LeadStage =
  | "new"
  | "contacted"
  | "survey"
  | "quoted"
  | "negotiation"
  | "converted"
  | "install"
  | "done"
  | "lost";

export interface DemoLead {
  id: string;
  name: string;
  phone: string;
  locality: string;
  bill: number;
  system: string;
  kw: string;
  source: string;
  owner: string;
  followUp: string;
  status: LeadStage;
  notes: string;
}

export interface DemoSurvey {
  id: string;
  lead: string;
  when: string;
  technician: string;
  status: "Requested" | "Scheduled" | "Done";
  roofSqft: string;
  notes: string;
}

export interface DemoProduct {
  id: string;
  name: string;
  summary: string;
  availability: "Enquiry" | "Featured";
  featured: boolean;
}

export interface DemoReview {
  id: string;
  name: string;
  text: string;
  status: "Pending" | "Approved" | "Rejected";
}

export interface DemoTicket {
  id: string;
  kind: string;
  customer: string;
  status: "Open" | "Assigned" | "Done";
  technician: string;
}

export interface DemoState {
  leads: DemoLead[];
  surveys: DemoSurvey[];
  products: DemoProduct[];
  reviews: DemoReview[];
  tickets: DemoTicket[];
  referrals: string[];
}

export const LEAD_STAGES: { id: LeadStage; label: string }[] = [
  { id: "new", label: "New Enquiry" },
  { id: "contacted", label: "Contacted" },
  { id: "survey", label: "Site Survey Scheduled" },
  { id: "quoted", label: "Quotation Sent" },
  { id: "negotiation", label: "Negotiation" },
  { id: "converted", label: "Converted" },
  { id: "install", label: "Installation Scheduled" },
  { id: "done", label: "Completed" },
  { id: "lost", label: "Lost" },
];

const KEY = "mamta-business-demo-v1";

export function seedDemo(): DemoState {
  return {
    leads: [
      { id: "L-104", name: "Sample — Anita", phone: "98XXXX2104", locality: "Barra", bill: 3200, system: "On-grid", kw: "3 kW", source: "Website calculator", owner: "Sample staff", followUp: "2026-12-14", status: "new", notes: "Asked about subsidy. Sample only." },
      { id: "L-118", name: "Sample — Shop 12", phone: "90XXXX4418", locality: "Damodar Nagar", bill: 9000, system: "Hybrid", kw: "8 kW", source: "WhatsApp", owner: "Sample staff", followUp: "2026-12-12", status: "survey", notes: "Shop load includes a cooler. Sample only." },
      { id: "L-121", name: "Sample — R. Verma", phone: "87XXXX9021", locality: "Naubasta", bill: 4500, system: "On-grid", kw: "5 kW", source: "QR card", owner: "Sample staff", followUp: "2026-12-16", status: "quoted", notes: "Quotation marked demo. Sample only." },
      { id: "L-130", name: "Sample — School office", phone: "93XXXX7750", locality: "Kanpur South", bill: 18000, system: "On-grid", kw: "15 kW", source: "Referral form", owner: "Sample staff", followUp: "2026-12-18", status: "negotiation", notes: "Commercial. No subsidy assumed. Sample only." },
    ],
    surveys: [
      { id: "S-22", lead: "Sample — Shop 12", when: "2026-12-13 11:00", technician: "Sample technician", status: "Scheduled", roofSqft: "900", notes: "North-east shade in the morning. Sample only." },
      { id: "S-23", lead: "Sample — Anita", when: "To schedule", technician: "Unassigned", status: "Requested", roofSqft: "", notes: "Came from the website form. Sample only." },
    ],
    products: [
      { id: "P-1", name: "Solar panels (sample listing)", summary: "Demonstration category. Brand and stock are not confirmed.", availability: "Featured", featured: true },
      { id: "P-2", name: "Hybrid inverter (sample listing)", summary: "Shows how a featured product could be edited.", availability: "Enquiry", featured: false },
      { id: "P-3", name: "Lithium battery (sample listing)", summary: "Price on request. Not live inventory.", availability: "Enquiry", featured: false },
    ],
    reviews: [
      { id: "R-1", name: "Sample Residential Customer", text: "बिल समझना आसान हो गया।", status: "Pending" },
      { id: "R-2", name: "Sample Business Customer", text: "Systems एक जगह देखने से फैसला आसान लगा।", status: "Approved" },
      { id: "R-3", name: "Sample Homeowner", text: "यह review demo के लिए reject किया गया उदाहरण है।", status: "Rejected" },
    ],
    tickets: [
      { id: "T-7", kind: "Panel cleaning", customer: "Sample — Barra home", status: "Open", technician: "Unassigned" },
      { id: "T-8", kind: "AMC renewal", customer: "Sample — shop", status: "Assigned", technician: "Sample technician" },
      { id: "T-9", kind: "Battery enquiry", customer: "Sample — Naubasta", status: "Done", technician: "Sample technician" },
    ],
    referrals: ["Sample neighbour in Barra — reward not promised"],
  };
}

export function loadDemo(): DemoState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seedDemo();
    const parsed = JSON.parse(raw) as DemoState;
    if (!parsed.leads || !parsed.products) return seedDemo();
    return parsed;
  } catch {
    return seedDemo();
  }
}

export function saveDemo(state: DemoState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function resetDemo() {
  localStorage.removeItem(KEY);
  return seedDemo();
}
