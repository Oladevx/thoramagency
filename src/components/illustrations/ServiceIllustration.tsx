"use client";

import { useId } from "react";
import type { ServiceIllustrationType } from "@/data/services";
import { cn } from "@/lib/utils";

const labels: Record<ServiceIllustrationType, string> = {
  "business-systems":
    "Illustration of a role-based operations dashboard with records, approvals and connected staff views",
  "customer-platforms":
    "Illustration of a customer web platform with a product catalogue and online checkout",
  "mobile-products":
    "Illustration of a cross-platform mobile app syncing between two phones",
  "automation-ai":
    "Illustration of an automated workflow routing a customer enquiry to messaging, CRM and follow-up",
  "strategy-architecture":
    "Illustration of a system architecture blueprint and phased delivery roadmap",
};

interface Props {
  type: ServiceIllustrationType;
  className?: string;
}

/**
 * Custom vector illustrations drawn in the Thoram palette. Purely
 * illustrative — not screenshots or claims about a specific product.
 */
export function ServiceIllustration({ type, className }: Props) {
  const patternId = `dots-${type}-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      viewBox="0 0 560 420"
      role="img"
      aria-label={labels[type]}
      className={cn("h-auto w-full", className)}
    >
      <defs>
        <pattern
          id={patternId}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.4" fill="#5B32E6" opacity="0.14" />
        </pattern>
      </defs>
      <rect width="560" height="420" rx="28" fill="#F4F1FF" />
      <rect width="560" height="420" rx="28" fill={`url(#${patternId})`} />

      {type === "business-systems" && <BusinessSystemsArt />}
      {type === "customer-platforms" && <CustomerPlatformsArt />}
      {type === "mobile-products" && <MobileProductsArt />}
      {type === "automation-ai" && <AutomationArt />}
      {type === "strategy-architecture" && <StrategyArt />}
    </svg>
  );
}

/* ── 1. Business systems: operational dashboard + approvals ─────────────── */
function BusinessSystemsArt() {
  return (
    <g>
      {/* Connector to floating approval card */}
      <path
        d="M404 214h44v-62"
        stroke="#5B32E6"
        strokeWidth="2"
        strokeDasharray="5 5"
        fill="none"
      />
      <circle cx="448" cy="150" r="5" fill="#F45A0A" />

      {/* Main app window */}
      <rect x="48" y="70" width="356" height="286" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="48" y="70" width="356" height="42" rx="18" fill="#FAFAFC" />
      <rect x="48" y="94" width="356" height="18" fill="#FAFAFC" />
      <line x1="48" y1="112" x2="404" y2="112" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="72" cy="91" r="4" fill="#D1D5DB" />
      <circle cx="86" cy="91" r="4" fill="#D1D5DB" />
      <circle cx="100" cy="91" r="4" fill="#D1D5DB" />
      <rect x="124" y="84" width="96" height="14" rx="7" fill="#E5E7EB" />

      {/* Sidebar */}
      <rect x="64" y="130" width="86" height="208" rx="12" fill="#F7F8FA" />
      <rect x="74" y="142" width="66" height="24" rx="8" fill="#5B32E6" />
      <rect x="84" y="150" width="34" height="8" rx="4" fill="#FFFFFF" opacity="0.9" />
      {[184, 212, 240, 268].map((y, i) => (
        <g key={y}>
          <circle cx="84" cy={y + 4} r="4" fill={i === 1 ? "#F45A0A" : "#D1D5DB"} />
          <rect x="96" y={y} width={i === 1 ? 44 : 34 + i * 4} height="8" rx="4" fill="#E5E7EB" />
        </g>
      ))}
      <rect x="74" y="306" width="66" height="22" rx="8" fill="#FFFFFF" stroke="#E5E7EB" />

      {/* Table / records */}
      <rect x="166" y="130" width="220" height="68" rx="12" fill="#F7F8FA" />
      <rect x="180" y="144" width="74" height="10" rx="5" fill="#111113" opacity="0.82" />
      <rect x="180" y="164" width="128" height="8" rx="4" fill="#D1D5DB" />
      <rect x="180" y="180" width="96" height="8" rx="4" fill="#E5E7EB" />
      <rect x="316" y="146" width="56" height="22" rx="11" fill="#E8F5EF" />
      <circle cx="328" cy="157" r="4" fill="#087A55" />
      <rect x="337" y="154" width="26" height="6" rx="3" fill="#087A55" opacity="0.6" />

      {[212, 250, 288].map((y, i) => (
        <g key={y}>
          <rect x="166" y={y} width="220" height="30" rx="9" fill="#FFFFFF" stroke="#E5E7EB" />
          <circle cx="184" cy={y + 15} r="8" fill={i === 0 ? "#EDE7FF" : i === 1 ? "#FFF0E5" : "#E8F5EF"} />
          <rect x="200" y={y + 11} width={92 - i * 12} height="8" rx="4" fill="#111113" opacity="0.72" />
          <rect x="304" y={y + 11} width="44" height="8" rx="4" fill="#D1D5DB" />
          <circle cx="368" cy={y + 15} r="5" fill={i === 0 ? "#087A55" : i === 1 ? "#F45A0A" : "#5B32E6"} />
        </g>
      ))}

      {/* Floating approval card */}
      <rect x="394" y="70" width="126" height="98" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="420" cy="98" r="14" fill="#F4F1FF" />
      <path d="M414 98l4 4 8-8" stroke="#5B32E6" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="442" y="89" width="58" height="8" rx="4" fill="#111113" opacity="0.8" />
      <rect x="442" y="103" width="40" height="7" rx="3.5" fill="#D1D5DB" />
      <rect x="410" y="128" width="94" height="26" rx="13" fill="#F45A0A" />
      <rect x="430" y="138" width="54" height="7" rx="3.5" fill="#FFFFFF" opacity="0.95" />

      {/* Floating report chip */}
      <rect x="354" y="322" width="156" height="52" rx="14" fill="#111113" />
      <rect x="370" y="338" width="52" height="8" rx="4" fill="#FFFFFF" opacity="0.5" />
      <rect x="370" y="353" width="78" height="10" rx="5" fill="#FFFFFF" />
      <rect x="464" y="336" width="32" height="24" rx="6" fill="#B9A3FF" />
      <path d="M470 352l6-7 5 4 7-9" stroke="#4321B8" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/* ── 2. Customer platforms: catalogue + checkout ────────────────────────── */
function CustomerPlatformsArt() {
  return (
    <g>
      {/* Browser window */}
      <rect x="46" y="62" width="390" height="296" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="46" y="62" width="390" height="40" rx="18" fill="#FAFAFC" />
      <rect x="46" y="84" width="390" height="18" fill="#FAFAFC" />
      <line x1="46" y1="102" x2="436" y2="102" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="70" cy="82" r="4" fill="#D1D5DB" />
      <circle cx="84" cy="82" r="4" fill="#D1D5DB" />
      <circle cx="98" cy="82" r="4" fill="#D1D5DB" />
      <rect x="120" y="74" width="150" height="16" rx="8" fill="#F1F1F4" />

      {/* Hero block */}
      <rect x="66" y="120" width="180" height="102" rx="12" fill="#F4F1FF" />
      <rect x="82" y="138" width="78" height="10" rx="5" fill="#5B32E6" />
      <rect x="82" y="158" width="138" height="14" rx="7" fill="#111113" opacity="0.86" />
      <rect x="82" y="180" width="112" height="10" rx="5" fill="#111113" opacity="0.25" />
      <rect x="82" y="198" width="64" height="20" rx="10" fill="#5B32E6" />

      {/* Product cards */}
      {[266, 352].map((x, i) => (
        <g key={x}>
          <rect x={x} y="120" width="76" height="102" rx="12" fill="#F7F8FA" stroke="#E5E7EB" />
          <rect x={x + 10} y="130" width="56" height="42" rx="8" fill={i === 0 ? "#FFE7D6" : "#E3DCFF"} />
          <rect x={x + 10} y="182" width="44" height="8" rx="4" fill="#111113" opacity="0.75" />
          <rect x={x + 10} y="197" width="28" height="8" rx="4" fill="#F45A0A" />
        </g>
      ))}

      {/* Lower rows */}
      {[242, 288].map((y, i) => (
        <g key={y}>
          <rect x="66" y={y} width="184" height="34" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
          <circle cx="84" cy={y + 17} r="8" fill={i === 0 ? "#F4F1FF" : "#FFF5ED"} />
          <rect x="100" y={y + 9} width="88" height="7" rx="3.5" fill="#111113" opacity="0.7" />
          <rect x="100" y={y + 21} width="56" height="6" rx="3" fill="#D1D5DB" />
        </g>
      ))}
      <rect x="266" y="242" width="162" height="80" rx="12" fill="#F7F8FA" />
      <rect x="282" y="258" width="60" height="8" rx="4" fill="#111113" opacity="0.75" />
      <rect x="282" y="276" width="116" height="8" rx="4" fill="#D1D5DB" />
      <rect x="282" y="292" width="94" height="8" rx="4" fill="#E5E7EB" />

      {/* Floating checkout card */}
      <rect x="360" y="170" width="152" height="188" rx="18" fill="#111113" />
      <rect x="378" y="190" width="56" height="8" rx="4" fill="#FFFFFF" opacity="0.45" />
      <rect x="378" y="208" width="96" height="12" rx="6" fill="#FFFFFF" />
      <rect x="378" y="236" width="116" height="34" rx="9" fill="#FFFFFF" opacity="0.08" />
      <rect x="390" y="249" width="48" height="8" rx="4" fill="#FFFFFF" opacity="0.55" />
      <rect x="378" y="278" width="116" height="34" rx="9" fill="#FFFFFF" opacity="0.08" />
      <rect x="390" y="291" width="60" height="8" rx="4" fill="#FFFFFF" opacity="0.55" />
      <rect x="378" y="324" width="116" height="34" rx="10" fill="#F45A0A" />
      <rect x="406" y="337" width="60" height="8" rx="4" fill="#FFFFFF" />
    </g>
  );
}

/* ── 3. Mobile products: two synced phones ──────────────────────────────── */
function MobileProductsArt() {
  return (
    <g>
      {/* Sync arc */}
      <path
        d="M236 58c48-22 96-8 118 24"
        stroke="#5B32E6"
        strokeWidth="2.5"
        strokeDasharray="6 6"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="356" cy="84" r="5" fill="#5B32E6" />

      {/* Phone A */}
      <rect x="138" y="52" width="152" height="316" rx="34" fill="#111113" />
      <rect x="146" y="60" width="136" height="300" rx="27" fill="#FFFFFF" />
      <rect x="192" y="68" width="44" height="6" rx="3" fill="#111113" />
      <rect x="158" y="88" width="112" height="76" rx="16" fill="#F4F1FF" />
      <circle cx="176" cy="110" r="9" fill="#5B32E6" />
      <rect x="192" y="103" width="58" height="8" rx="4" fill="#111113" opacity="0.8" />
      <rect x="192" y="117" width="40" height="6" rx="3" fill="#111113" opacity="0.3" />
      <rect x="172" y="138" width="84" height="10" rx="5" fill="#5B32E6" opacity="0.25" />
      {[178, 216, 254].map((y, i) => (
        <g key={y}>
          <rect x="158" y={y} width="112" height="28" rx="9" fill="#F7F8FA" />
          <circle cx="172" cy={y + 14} r="6" fill={i === 0 ? "#F45A0A" : i === 1 ? "#5B32E6" : "#087A55"} />
          <rect x="186" y={y + 10} width={66 - i * 8} height="8" rx="4" fill="#111113" opacity="0.62" />
        </g>
      ))}
      <rect x="158" y="298" width="112" height="36" rx="18" fill="#111113" />
      <rect x="186" y="313" width="56" height="7" rx="3.5" fill="#FFFFFF" />
      <rect x="196" y="344" width="36" height="4" rx="2" fill="#D1D5DB" />

      {/* Phone B */}
      <rect x="274" y="100" width="152" height="292" rx="34" fill="#4321B8" />
      <rect x="282" y="108" width="136" height="276" rx="27" fill="#F7F8FA" />
      <rect x="328" y="116" width="44" height="6" rx="3" fill="#4321B8" />
      <rect x="296" y="136" width="108" height="86" rx="16" fill="#4321B8" />
      <circle cx="316" cy="160" r="11" fill="#FFFFFF" opacity="0.18" />
      <path d="M311 160l4 4 8-8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="334" y="152" width="52" height="8" rx="4" fill="#FFFFFF" opacity="0.92" />
      <rect x="334" y="166" width="38" height="6" rx="3" fill="#FFFFFF" opacity="0.5" />
      <rect x="310" y="188" width="80" height="24" rx="12" fill="#B9A3FF" />

      {[236, 272, 308].map((y, i) => (
        <g key={y}>
          <rect x="296" y={y} width="108" height="28" rx="9" fill="#FFFFFF" stroke="#E5E7EB" />
          <rect x="308" y={y + 10} width={54 - i * 6} height="8" rx="4" fill="#111113" opacity="0.6" />
          <rect x="356" y={y + 10} width="34" height="8" rx="4" fill={i === 1 ? "#F45A0A" : "#087A55"} opacity="0.85" />
        </g>
      ))}

      {/* Offline badge */}
      <rect x="320" y="332" width="106" height="34" rx="17" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="340" cy="349" r="7" fill="#087A55" />
      <path d="M336.5 349l2.5 2.5 4.5-4.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="354" y="345" width="56" height="8" rx="4" fill="#111113" opacity="0.7" />

      {/* Signal chip */}
      <rect x="64" y="196" width="106" height="42" rx="14" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="86" cy="217" r="10" fill="#FFF5ED" />
      <path d="M82 217l3 3 6-6" stroke="#B83D00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="102" y="209" width="50" height="8" rx="4" fill="#111113" opacity="0.75" />
      <rect x="102" y="222" width="34" height="6" rx="3" fill="#D1D5DB" />
    </g>
  );
}

/* ── 4. Automation & AI: enquiry routed across channels ─────────────────── */
function AutomationArt() {
  return (
    <g>
      {/* Input message */}
      <rect x="38" y="146" width="150" height="78" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="54" y="162" width="74" height="9" rx="4.5" fill="#111113" opacity="0.8" />
      <rect x="54" y="180" width="114" height="8" rx="4" fill="#D1D5DB" />
      <rect x="54" y="196" width="86" height="8" rx="4" fill="#E5E7EB" />
      <circle cx="164" cy="166" r="7" fill="#F45A0A" />

      {/* Connectors */}
      <path d="M188 185h44" stroke="#5B32E6" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M280 166c30 0 28-72 62-72" stroke="#5B32E6" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M280 185h60" stroke="#5B32E6" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M280 206c30 0 28 72 62 72" stroke="#5B32E6" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Automation core */}
      <circle cx="256" cy="186" r="46" fill="#5B32E6" />
      <circle cx="256" cy="186" r="34" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2" strokeDasharray="4 5" />
      <path
        d="M256 164l6.2 15.8L278 186l-15.8 6.2L256 208l-6.2-15.8L234 186l15.8-6.2L256 164Z"
        fill="#FFFFFF"
      />
      <circle cx="256" cy="132" r="9" fill="#F45A0A" />
      <path d="M252.5 132l2.5 2.5 4.5-4.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Outputs */}
      {[
        { y: 72, color: "#087A55", w: 98 },
        { y: 164, color: "#111113", w: 82 },
        { y: 256, color: "#F45A0A", w: 88 },
      ].map((row, i) => (
        <g key={row.y}>
          <rect x="344" y={row.y} width="176" height="52" rx="14" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
          <circle cx="370" cy={row.y + 26} r="13" fill={row.color} opacity="0.12" />
          <circle cx="370" cy={row.y + 26} r="5" fill={row.color} />
          <rect x="392" y={row.y + 15} width={row.w - 20} height="8" rx="4" fill="#111113" opacity="0.78" />
          <rect x="392" y={row.y + 30} width={row.w - 44} height="7" rx="3.5" fill="#D1D5DB" />
          <circle cx="498" cy={row.y + 26} r="8" fill={i === 1 ? "#F4F1FF" : "#F7F8FA"} />
        </g>
      ))}

      {/* Human-in-the-loop card */}
      <rect x="152" y="318" width="230" height="54" rx="16" fill="#111113" />
      <circle cx="178" cy="345" r="12" fill="#B9A3FF" />
      <path d="M173 345l4 4 7-8" stroke="#111113" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="198" y="334" width="90" height="8" rx="4" fill="#FFFFFF" opacity="0.9" />
      <rect x="198" y="349" width="62" height="7" rx="3.5" fill="#FFFFFF" opacity="0.4" />
      <rect x="318" y="334" width="48" height="22" rx="11" fill="#5B32E6" />
      <circle cx="352" cy="345" r="4" fill="#FFFFFF" />
    </g>
  );
}

/* ── 5. Strategy & architecture: blueprint + phased roadmap ─────────────── */
function StrategyArt() {
  return (
    <g>
      {/* Blueprint grid */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={`v${i}`} x1={64 + i * 72} y1="46" x2={64 + i * 72} y2="374" stroke="#5B32E6" strokeOpacity="0.09" strokeWidth="1.5" />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={`h${i}`} x1="44" y1={62 + i * 72} x2="516" y2={62 + i * 72} stroke="#5B32E6" strokeOpacity="0.09" strokeWidth="1.5" />
      ))}

      {/* Portal layer */}
      <rect x="128" y="66" width="304" height="58" rx="14" fill="#FFFFFF" stroke="#111113" strokeWidth="2" />
      <rect x="148" y="82" width="28" height="26" rx="8" fill="#F4F1FF" />
      <circle cx="162" cy="95" r="6" fill="#5B32E6" />
      <rect x="190" y="82" width="104" height="10" rx="5" fill="#111113" />
      <rect x="190" y="100" width="150" height="8" rx="4" fill="#D1D5DB" />
      <rect x="372" y="84" width="42" height="22" rx="11" fill="#F4F1FF" />
      <rect x="382" y="92" width="22" height="6" rx="3" fill="#5B32E6" />

      {/* Connectors down */}
      <path d="M200 124v20M288 124v20M376 124v20" stroke="#5B32E6" strokeWidth="2.5" strokeDasharray="4 4" />

      {/* API layer */}
      <rect x="88" y="144" width="384" height="58" rx="14" fill="#5B32E6" />
      <rect x="108" y="160" width="28" height="26" rx="8" fill="#FFFFFF" fillOpacity="0.16" />
      <path d="M117 170l5 4 5-4" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="150" y="160" width="124" height="10" rx="5" fill="#FFFFFF" />
      <rect x="150" y="178" width="168" height="8" rx="4" fill="#FFFFFF" opacity="0.45" />
      <rect x="392" y="163" width="60" height="20" rx="10" fill="#111113" />
      <circle cx="406" cy="173" r="4" fill="#B9A3FF" />
      <rect x="416" y="170" width="26" height="6" rx="3" fill="#FFFFFF" opacity="0.8" />

      {/* Connectors down */}
      <path d="M188 202v24M372 202v24" stroke="#5B32E6" strokeWidth="2.5" strokeDasharray="4 4" />

      {/* Data layer */}
      <rect x="128" y="226" width="304" height="58" rx="14" fill="#FFFFFF" stroke="#111113" strokeWidth="2" />
      <ellipse cx="162" cy="242" rx="14" ry="5" fill="#FFE7D6" stroke="#F45A0A" strokeWidth="2" />
      <path d="M148 242v22c0 2.8 6.3 5 14 5s14-2.2 14-5v-22" fill="#FFF5ED" stroke="#F45A0A" strokeWidth="2" />
      <rect x="190" y="242" width="104" height="10" rx="5" fill="#111113" />
      <rect x="190" y="260" width="150" height="8" rx="4" fill="#D1D5DB" />
      <rect x="362" y="244" width="52" height="22" rx="11" fill="#E8F5EF" />
      <rect x="374" y="252" width="28" height="6" rx="3" fill="#087A55" />

      {/* Roadmap phases */}
      <rect x="88" y="312" width="384" height="64" rx="16" fill="#FFFFFF" fillOpacity="0.72" stroke="#E5E7EB" strokeWidth="2" />
      {["01", "02", "03", "04"].map((n, i) => (
        <g key={n}>
          <circle cx={126 + i * 100} cy="344" r="16" fill={i === 0 ? "#111113" : "#FFFFFF"} stroke={i === 0 ? "#111113" : "#D1D5DB"} strokeWidth="2" />
          <text
            x={126 + i * 100}
            y="348.5"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={i === 0 ? "#FFFFFF" : "#626976"}
            fontFamily="var(--font-geist-sans), system-ui, sans-serif"
          >
            {n}
          </text>
          {i < 3 && (
            <line x1={146 + i * 100} y1="344" x2={204 + i * 100} y2="344" stroke="#D1D5DB" strokeWidth="2" strokeDasharray="4 4" />
          )}
        </g>
      ))}
    </g>
  );
}
