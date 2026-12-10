import { useState } from "react";
import type { SystemType } from "@/lib/calculator-types";
import { useI18n, type Copy } from "@/lib/i18n";

const modes: { id: SystemType; label: Copy; text: Copy }[] = [
  {
    id: "on-grid",
    label: { hi: "On-Grid", en: "On-grid" },
    text: {
      hi: "धूप panel पर पड़ती है, inverter उसे घर की बिजली बनाता है, और grid जुड़ी रहती है। अतिरिक्त units net metering होने पर grid में जा सकती हैं। Grid कटते ही यह system रुक जाता है।",
      en: "Sunlight hits the panels, the inverter makes it usable at home, and the grid stays connected. Extra units can go to the grid if net metering exists. This system stops when the grid fails.",
    },
  },
  {
    id: "off-grid",
    label: { hi: "Off-Grid", en: "Off-grid" },
    text: {
      hi: "Panels battery भरते हैं और inverter घर चलाता है। Grid इस रास्ते में जरूरी नहीं। जितनी ऊर्जा battery में है, उतनी देर load चलेगा। बड़ा load छोटी battery को जल्दी खाली कर देता है।",
      en: "Panels charge the battery and the inverter runs the home. The grid is not required on this path. Loads run for as long as the battery holds energy. A large load empties a small battery quickly.",
    },
  },
  {
    id: "hybrid",
    label: { hi: "Hybrid", en: "Hybrid" },
    text: {
      hi: "Hybrid inverter solar, battery और grid तीनों को संभालता है। दिन में घर solar चला सकता है, battery भर सकती है, और cut में चुने हुए उपकरण battery से चल सकते हैं।",
      en: "A hybrid inverter manages solar, battery and grid. By day the home can run on solar, the battery can charge, and during a cut selected appliances can run from the battery.",
    },
  },
];

export function EnergyFlow() {
  const { t } = useI18n();
  const [mode, setMode] = useState<SystemType>("hybrid");
  const current = modes.find((item) => item.id === mode)!;
  const showGrid = mode !== "off-grid";
  const showBattery = mode !== "on-grid";

  return (
    <div>
      <div role="tablist" aria-label={t({ hi: "Energy flow", en: "Energy flow" })} className="flex flex-wrap gap-2">
        {modes.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={mode === item.id}
            className={
              mode === item.id
                ? "min-h-11 bg-mamta-sun px-4 text-sm font-bold text-mamta-navy"
                : "min-h-11 border border-white/20 px-4 text-sm font-semibold text-white"
            }
            onClick={() => setMode(item.id)}
          >
            {t(item.label)}
          </button>
        ))}
      </div>
      <div className="mt-6 overflow-x-auto">
        <svg viewBox="0 0 760 220" className="h-auto w-full min-w-[320px]" role="img" aria-labelledby="flow-title">
          <title id="flow-title">{t(current.label)}</title>
          <FlowNode x={40} y={70} label={t({ hi: "सूरज", en: "Sun" })} />
          <FlowNode x={200} y={70} label={t({ hi: "Panels", en: "Panels" })} />
          <FlowNode x={380} y={70} label={t({ hi: "Inverter", en: "Inverter" })} />
          <FlowNode x={560} y={70} label={t({ hi: "घर", en: "Home" })} />
          <FlowLine x1={110} y1={96} x2={200} y2={96} />
          <FlowLine x1={270} y1={96} x2={380} y2={96} />
          <FlowLine x1={450} y1={96} x2={560} y2={96} />
          {showBattery ? (
            <>
              <FlowNode x={380} y={150} label={t({ hi: "Battery", en: "Battery" })} />
              <FlowLine x1={415} y1={122} x2={415} y2={150} />
            </>
          ) : null}
          {showGrid ? (
            <>
              <FlowNode x={560} y={150} label="Grid" />
              <FlowLine x1={520} y1={122} x2={590} y2={150} />
            </>
          ) : (
            <text x={560} y={175} fill="#94a3b8" fontSize="13">
              {t({ hi: "Grid जरूरी नहीं", en: "Grid not required" })}
            </text>
          )}
        </svg>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/80 sm:text-base">{t(current.text)}</p>
    </div>
  );
}

function FlowNode({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width={70} height={52} fill="#063D25" stroke="#FFC107" strokeWidth="1.5" />
      <text x={x + 35} y={y + 32} textAnchor="middle" fill="#ffffff" fontSize="13" fontFamily="Hind, sans-serif">
        {label}
      </text>
    </g>
  );
}

function FlowLine({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="#FFC107"
      strokeWidth="2"
      strokeDasharray="6 8"
      className="animate-flow"
    />
  );
}
