"use client";

import { useId } from "react";
import { ServiceIllustration } from "./ServiceIllustration";
import { cn } from "@/lib/utils";

export type SolutionVisualType =
  | "school"
  | "property"
  | "mobile"
  | "care"
  | "hospitality"
  | "growth"
  | "sales"
  | "conversion"
  | "visibility"
  | "automation"
  | "lead-routing";

interface Props {
  type: SolutionVisualType;
  className?: string;
  /** Overrides the default accessible label. */
  label?: string;
}

const labels: Record<SolutionVisualType, string> = {
  school:
    "Illustrative workflow visual showing a fee receipt, a computed report card and a parent notification",
  property:
    "Illustrative workflow visual showing a property listing, a multi-stage deal pipeline and an inspection calendar",
  mobile:
    "Illustration of a cross-platform mobile app syncing between two phones",
  care:
    "Illustrative workflow visual showing an appointment calendar, patient billing record and reminder message",
  hospitality:
    "Illustrative workflow visual showing a direct booking checkout, guest message and housekeeping task",
  growth:
    "Illustrative workflow visual showing attributed marketing channels feeding a pipeline dashboard",
  sales:
    "Illustrative workflow visual showing prospect sourcing, verification and multi-channel follow-up",
  conversion:
    "Illustrative workflow visual comparing two page variants with conversion bars",
  visibility:
    "Illustrative workflow visual showing a search result, editorial calendar and published article",
  automation:
    "Illustration of an automated workflow routing a customer enquiry to messaging, CRM and follow-up",
  "lead-routing":
    "Workflow diagram showing a property inquiry automatically routed to a sales agent on WhatsApp and synchronised to a CRM",
};

/** Abstract, clearly illustrative workflow artwork for products without approved screenshots. */
export function SolutionIllustration({ type, className, label }: Props) {
  const patternId = `sdots-${type}-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  if (type === "mobile") {
    return <ServiceIllustration type="mobile-products" className={className} />;
  }
  if (type === "automation") {
    return <ServiceIllustration type="automation-ai" className={className} />;
  }

  return (
    <svg
      viewBox="0 0 560 420"
      role="img"
      aria-label={label || labels[type]}
      className={cn("h-auto w-full", className)}
    >
      <defs>
        <pattern id={patternId} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#5B32E6" opacity="0.14" />
        </pattern>
      </defs>
      <rect width="560" height="420" rx="28" fill="#F4F1FF" />
      <rect width="560" height="420" rx="28" fill={`url(#${patternId})`} />
      {type === "school" && <SchoolArt />}
      {type === "property" && <PropertyArt />}
      {type === "care" && <CareArt />}
      {type === "hospitality" && <HospitalityArt />}
      {type === "growth" && <GrowthArt />}
      {type === "sales" && <SalesArt />}
      {type === "conversion" && <ConversionArt />}
      {type === "visibility" && <VisibilityArt />}
      {type === "lead-routing" && <LeadRoutingArt />}
    </svg>
  );
}

function SchoolArt() {
  return (
    <g>
      {/* Report card */}
      <rect x="52" y="66" width="234" height="288" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="72" y="88" width="84" height="12" rx="6" fill="#111113" />
      <rect x="72" y="108" width="52" height="8" rx="4" fill="#5B32E6" />
      <line x1="72" y1="130" x2="266" y2="130" stroke="#E5E7EB" strokeWidth="2" />
      {[148, 174, 200, 226].map((y, i) => (
        <g key={y}>
          <rect x="72" y={y} width={96 - i * 10} height="8" rx="4" fill="#D1D5DB" />
          <rect x="196" y={y} width="34" height="8" rx="4" fill={i === 0 ? "#087A55" : "#111113"} opacity={i === 0 ? 0.9 : 0.7} />
          <rect x="240" y={y} width="26" height="8" rx="4" fill="#E5E7EB" />
        </g>
      ))}
      <rect x="72" y="258" width="112" height="10" rx="5" fill="#111113" opacity="0.8" />
      <rect x="72" y="284" width="194" height="46" rx="12" fill="#F4F1FF" />
      <path d="M94 295l7 7 13-14" stroke="#5B32E6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="124" y="294" width="76" height="8" rx="4" fill="#4321B8" />
      <rect x="124" y="309" width="108" height="7" rx="3.5" fill="#5B32E6" opacity="0.3" />

      {/* Receipt card */}
      <rect x="310" y="96" width="198" height="104" rx="16" fill="#111113" />
      <rect x="330" y="116" width="56" height="8" rx="4" fill="#FFFFFF" opacity="0.45" />
      <rect x="330" y="136" width="112" height="14" rx="7" fill="#FFFFFF" />
      <rect x="330" y="164" width="66" height="8" rx="4" fill="#FFFFFF" opacity="0.5" />
      <rect x="436" y="158" width="52" height="24" rx="12" fill="#087A55" />
      <path d="M449 170l4 4 8-8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Parent message bubble */}
      <rect x="310" y="222" width="198" height="120" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="338" cy="254" r="15" fill="#5B32E6" />
      <path d="M332 256c2 2 10 2 12 0M335 249.5h.01M341 249.5h.01" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
      <rect x="364" y="242" width="86" height="9" rx="4.5" fill="#111113" opacity="0.8" />
      <rect x="364" y="259" width="54" height="7" rx="3.5" fill="#D1D5DB" />
      <rect x="328" y="286" width="162" height="34" rx="10" fill="#F7F8FA" />
      <rect x="342" y="296" width="92" height="7" rx="3.5" fill="#111113" opacity="0.55" />
      <rect x="342" y="308" width="64" height="6" rx="3" fill="#D1D5DB" />

      {/* Notification chip */}
      <rect x="342" y="52" width="150" height="44" rx="14" fill="#5B32E6" />
      <circle cx="364" cy="74" r="8" fill="#FFFFFF" fillOpacity="0.2" />
      <circle cx="364" cy="74" r="3" fill="#FFFFFF" />
      <rect x="382" y="66" width="78" height="8" rx="4" fill="#FFFFFF" />
      <rect x="382" y="79" width="50" height="6" rx="3" fill="#FFFFFF" opacity="0.55" />
    </g>
  );
}

function PropertyArt() {
  return (
    <g>
      {/* Listing card */}
      <rect x="46" y="70" width="240" height="258" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="62" y="86" width="208" height="114" rx="12" fill="#EDE7FF" />
      <path d="M62 170l58-44 44 34 34-26 72 56v10H62Z" fill="#B9A3FF" opacity="0.7" />
      <circle cx="96" cy="118" r="14" fill="#FFFFFF" opacity="0.8" />
      <rect x="62" y="214" width="112" height="12" rx="6" fill="#111113" />
      <rect x="62" y="236" width="80" height="8" rx="4" fill="#D1D5DB" />
      <rect x="62" y="262" width="64" height="24" rx="12" fill="#5B32E6" />
      <rect x="206" y="214" width="64" height="26" rx="13" fill="#FFF5ED" />
      <rect x="220" y="224" width="36" height="7" rx="3.5" fill="#B83D00" />
      <rect x="62" y="298" width="192" height="8" rx="4" fill="#E5E7EB" />

      {/* Pipeline stages */}
      <rect x="308" y="70" width="206" height="150" rx="16" fill="#111113" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx="334" cy={98 + i * 32} r="7" fill={i === 3 ? "#F45A0A" : i < 2 ? "#087A55" : "#B9A3FF"} />
          {i < 3 && <line x1="334" y1={105 + i * 32} x2="334" y2={122 + i * 32} stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2" />}
          <rect x="352" y={93 + i * 32} width={124 - i * 14} height="9" rx="4.5" fill="#FFFFFF" opacity={i === 3 ? 1 : 0.72} />
          <rect x="482" y={94 + i * 32} width="16" height="7" rx="3.5" fill="#FFFFFF" opacity="0.3" />
        </g>
      ))}

      {/* Inspection calendar */}
      <rect x="308" y="238" width="206" height="112" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={322 + (i % 3) * 60} y={256 + Math.floor(i / 3) * 40} width="50" height="30" rx="8" fill={i === 1 ? "#5B32E6" : i === 4 ? "#FFF0E5" : "#F7F8FA"} />
      ))}
      <circle cx="407" cy="271" r="6" fill="#FFFFFF" />
      <rect x="396" y="283" width="22" height="4" rx="2" fill="#FFFFFF" opacity="0.7" />
    </g>
  );
}

function CareArt() {
  return (
    <g>
      {/* Appointment card */}
      <rect x="48" y="64" width="224" height="292" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="68" y="86" width="96" height="12" rx="6" fill="#111113" />
      <rect x="68" y="108" width="58" height="8" rx="4" fill="#5B32E6" />
      {[136, 186, 236].map((y, i) => (
        <g key={y}>
          <rect x="68" y={y} width="184" height="38" rx="11" fill={i === 0 ? "#F4F1FF" : "#F7F8FA"} />
          <rect x="80" y={y + 8} width="42" height="8" rx="4" fill="#111113" opacity="0.75" />
          <rect x="80" y={y + 21} width={76 - i * 10} height="7" rx="3.5" fill="#111113" opacity="0.35" />
          <rect x="204" y={y + 9} width="34" height="20" rx="10" fill={i === 0 ? "#5B32E6" : "#E5E7EB"} />
        </g>
      ))}
      <rect x="68" y="294" width="184" height="42" rx="12" fill="#111113" />
      <rect x="86" y="308" width="70" height="8" rx="4" fill="#FFFFFF" opacity="0.85" />
      <rect x="86" y="320" width="44" height="6" rx="3" fill="#FFFFFF" opacity="0.4" />
      <circle cx="224" cy="315" r="10" fill="#B9A3FF" />

      {/* Reminder message */}
      <rect x="300" y="70" width="208" height="94" rx="16" fill="#5B32E6" />
      <circle cx="328" cy="100" r="14" fill="#FFFFFF" fillOpacity="0.18" />
      <path d="M321 100l5 5 9-10" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="352" y="88" width="106" height="10" rx="5" fill="#FFFFFF" />
      <rect x="352" y="106" width="72" height="8" rx="4" fill="#FFFFFF" opacity="0.5" />
      <rect x="320" y="130" width="168" height="20" rx="10" fill="#FFFFFF" fillOpacity="0.16" />
      <rect x="334" y="137" width="80" height="6" rx="3" fill="#FFFFFF" opacity="0.6" />

      {/* Billing record */}
      <rect x="300" y="188" width="208" height="168" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="320" y="208" width="72" height="10" rx="5" fill="#111113" opacity="0.82" />
      <line x1="320" y1="236" x2="488" y2="236" stroke="#E5E7EB" strokeWidth="2" />
      {[252, 276, 300].map((y, i) => (
        <g key={y}>
          <rect x="320" y={y} width={84 - i * 8} height="8" rx="4" fill="#D1D5DB" />
          <rect x="446" y={y} width="42" height="8" rx="4" fill="#111113" opacity="0.7" />
        </g>
      ))}
      <rect x="320" y="324" width="168" height="20" rx="10" fill="#E8F5EF" />
      <rect x="334" y="331" width="58" height="6" rx="3" fill="#087A55" />
      <rect x="424" y="331" width="50" height="6" rx="3" fill="#087A55" opacity="0.5" />
    </g>
  );
}

function HospitalityArt() {
  return (
    <g>
      {/* Booking card */}
      <rect x="52" y="64" width="252" height="292" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="72" y="86" width="94" height="12" rx="6" fill="#111113" />
      <rect x="72" y="108" width="54" height="8" rx="4" fill="#5B32E6" />
      {/* Calendar strip */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i}>
          <rect x={72 + i * 31} y="136" width="25" height="42" rx="8" fill={i === 2 ? "#5B32E6" : i === 3 ? "#EDE7FF" : "#F7F8FA"} />
          <rect x={80 + i * 31} y="146" width="9" height="6" rx="3" fill={i === 2 ? "#FFFFFF" : "#111113"} opacity={i === 2 ? 0.9 : 0.4} />
          <rect x={79 + i * 31} y="160" width="11" height="8" rx="4" fill={i === 2 ? "#FFFFFF" : "#111113"} opacity={i === 2 ? 1 : 0.72} />
        </g>
      ))}
      <rect x="72" y="198" width="212" height="64" rx="12" fill="#F7F8FA" />
      <circle cx="96" cy="230" r="13" fill="#FFE7D6" />
      <path d="M90 230h12M96 224v12" stroke="#B83D00" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="120" y="216" width="92" height="9" rx="4.5" fill="#111113" opacity="0.82" />
      <rect x="120" y="234" width="128" height="8" rx="4" fill="#D1D5DB" />
      <rect x="72" y="278" width="100" height="14" rx="7" fill="#111113" />
      <rect x="184" y="278" width="100" height="14" rx="7" fill="#5B32E6" />
      <rect x="72" y="314" width="212" height="26" rx="13" fill="#F45A0A" />
      <rect x="130" y="323" width="96" height="8" rx="4" fill="#FFFFFF" />

      {/* Guest chat */}
      <rect x="324" y="70" width="184" height="118" rx="16" fill="#111113" />
      <circle cx="350" cy="98" r="13" fill="#25D366" opacity="0.9" />
      <path d="M344 99c0 3 2 5 5 5l-2-3 3-2-1 3c-.5 1-2 2-4 1-1.5-.5-1.5-2-1-4Z" fill="#FFFFFF" />
      <rect x="372" y="88" width="94" height="9" rx="4.5" fill="#FFFFFF" />
      <rect x="372" y="104" width="58" height="7" rx="3.5" fill="#FFFFFF" opacity="0.45" />
      <rect x="344" y="132" width="140" height="34" rx="10" fill="#FFFFFF" fillOpacity="0.08" />
      <rect x="356" y="142" width="84" height="7" rx="3.5" fill="#FFFFFF" opacity="0.65" />
      <rect x="356" y="154" width="52" height="6" rx="3" fill="#FFFFFF" opacity="0.35" />

      {/* Housekeeping board */}
      <rect x="324" y="208" width="184" height="148" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="342" y={228 + i * 38} width="148" height="28" rx="9" fill={i === 0 ? "#F4F1FF" : "#F7F8FA"} />
          <circle cx="358" cy={242 + i * 38} r="6" fill={i === 0 ? "#5B32E6" : i === 1 ? "#F45A0A" : "#087A55"} />
          <rect x="372" y={238 + i * 38} width={78 - i * 10} height="8" rx="4" fill="#111113" opacity="0.65" />
        </g>
      ))}
    </g>
  );
}

function GrowthArt() {
  return (
    <g>
      {/* Attribution dashboard */}
      <rect x="50" y="64" width="332" height="292" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="72" y="86" width="110" height="12" rx="6" fill="#111113" />
      <rect x="72" y="110" width="154" height="8" rx="4" fill="#D1D5DB" />
      {/* Chart bars */}
      <line x1="72" y1="304" x2="360" y2="304" stroke="#E5E7EB" strokeWidth="2" />
      {[54, 84, 66, 118, 142, 164].map((h, i) => (
        <rect
          key={i}
          x={80 + i * 46}
          y={304 - h}
          width="28"
          height={h}
          rx="8"
          fill={i === 4 ? "#5B32E6" : i === 5 ? "#B9A3FF" : "#EDE7FF"}
        />
      ))}
      <rect x="72" y="138" width="124" height="56" rx="12" fill="#F7F8FA" />
      <rect x="86" y="150" width="48" height="7" rx="3.5" fill="#626976" />
      <rect x="86" y="166" width="72" height="16" rx="5" fill="#111113" />

      {/* Channel cards */}
      <rect x="404" y="64" width="110" height="90" rx="16" fill="#111113" />
      <circle cx="432" cy="94" r="14" fill="#B9A3FF" />
      <rect x="456" y="86" width="42" height="8" rx="4" fill="#FFFFFF" opacity="0.85" />
      <rect x="456" y="100" width="28" height="7" rx="3.5" fill="#FFFFFF" opacity="0.4" />
      <rect x="422" y="122" width="76" height="8" rx="4" fill="#FFFFFF" opacity="0.55" />

      <rect x="404" y="172" width="110" height="90" rx="16" fill="#5B32E6" />
      <circle cx="432" cy="202" r="14" fill="#FFFFFF" fillOpacity="0.2" />
      <path d="M426 202l4 4 8-8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="456" y="194" width="42" height="8" rx="4" fill="#FFFFFF" />
      <rect x="456" y="208" width="28" height="7" rx="3.5" fill="#FFFFFF" opacity="0.5" />
      <rect x="422" y="230" width="76" height="8" rx="4" fill="#FFFFFF" opacity="0.6" />

      {/* Lead score cards */}
      <rect x="404" y="280" width="110" height="76" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      {[0, 1].map((i) => (
        <g key={i}>
          <circle cx="426" cy={304 + i * 28} r="8" fill={i === 0 ? "#087A55" : "#F45A0A"} opacity="0.16" />
          <circle cx="426" cy={304 + i * 28} r="3" fill={i === 0 ? "#087A55" : "#F45A0A"} />
          <rect x="444" y={300 + i * 28} width={50 - i * 12} height="8" rx="4" fill="#111113" opacity="0.7" />
        </g>
      ))}

      {/* Floating pipeline chip */}
      <rect x="114" y="330" width="208" height="52" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="142" cy="356" r="13" fill="#F4F1FF" />
      <path d="M136 358l5-8 4 5 5-7" stroke="#5B32E6" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="166" y="345" width="84" height="8" rx="4" fill="#111113" opacity="0.8" />
      <rect x="166" y="360" width="56" height="7" rx="3.5" fill="#D1D5DB" />
      <rect x="266" y="345" width="42" height="22" rx="11" fill="#E8F5EF" />
      <rect x="276" y="353" width="22" height="6" rx="3" fill="#087A55" />
    </g>
  );
}

function SalesArt() {
  return (
    <g>
      {/* ICP brief */}
      <rect x="48" y="70" width="176" height="128" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="78" cy="100" r="13" fill="#F4F1FF" />
      <circle cx="78" cy="96" r="4.5" fill="#5B32E6" />
      <path d="M70 109c2-5 14-5 16 0" fill="#5B32E6" />
      <rect x="100" y="88" width="74" height="9" rx="4.5" fill="#111113" opacity="0.8" />
      <rect x="100" y="104" width="48" height="7" rx="3.5" fill="#D1D5DB" />
      {[134, 158].map((y, i) => (
        <g key={y}>
          <rect x="68" y={y} width={134 - i * 28} height="10" rx="5" fill={i === 0 ? "#EDE7FF" : "#F7F8FA"} />
        </g>
      ))}

      {/* Sequence lane */}
      <path d="M232 134h48" stroke="#5B32E6" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="242" cy="134" r="4" fill="#5B32E6" />

      <rect x="290" y="70" width="222" height="128" rx="16" fill="#111113" />
      <rect x="310" y="92" width="104" height="10" rx="5" fill="#FFFFFF" opacity="0.9" />
      {[
        { y: 118, c: "#25D366" },
        { y: 144, c: "#B9A3FF" },
        { y: 170, c: "#FFB48A" },
      ].map((row, i) => (
        <g key={row.y}>
          <circle cx="320" cy={row.y} r="7" fill={row.c} />
          <rect x="338" y={row.y - 4} width={118 - i * 16} height="8" rx="4" fill="#FFFFFF" opacity="0.6" />
          <rect x="474" y={row.y - 4} width="20" height="8" rx="4" fill="#FFFFFF" opacity="0.25" />
        </g>
      ))}

      {/* Verification + booking */}
      <rect x="48" y="222" width="212" height="136" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="68" y="242" width="90" height="10" rx="5" fill="#111113" opacity="0.8" />
      <rect x="68" y="262" width="140" height="8" rx="4" fill="#D1D5DB" />
      <rect x="68" y="290" width="172" height="20" rx="10" fill="#F7F8FA" />
      <circle cx="82" cy="300" r="4" fill="#087A55" />
      <rect x="96" y="296" width="72" height="8" rx="4" fill="#111113" opacity="0.55" />
      <rect x="68" y="318" width="172" height="20" rx="10" fill="#F7F8FA" />
      <circle cx="82" cy="328" r="4" fill="#087A55" />
      <rect x="96" y="324" width="92" height="8" rx="4" fill="#111113" opacity="0.55" />

      <rect x="290" y="222" width="222" height="136" rx="16" fill="#5B32E6" />
      <rect x="310" y="242" width="86" height="10" rx="5" fill="#FFFFFF" opacity="0.95" />
      <rect x="310" y="262" width="130" height="8" rx="4" fill="#FFFFFF" opacity="0.5" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={310 + i * 44} y="292" width="34" height="34" rx="10" fill="#FFFFFF" fillOpacity={i === 2 ? 1 : 0.16} />
      ))}
      <circle cx="427" cy="309" r="6" fill="#5B32E6" />
      <rect x="310" y="336" width="120" height="8" rx="4" fill="#FFFFFF" opacity="0.45" />
    </g>
  );
}

function ConversionArt() {
  return (
    <g>
      {/* Variant A */}
      <rect x="48" y="70" width="222" height="254" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="68" y="90" width="66" height="22" rx="11" fill="#F7F8FA" />
      <rect x="80" y="97" width="42" height="8" rx="4" fill="#626976" />
      <rect x="68" y="130" width="160" height="14" rx="7" fill="#111113" opacity="0.85" />
      <rect x="68" y="152" width="110" height="14" rx="7" fill="#111113" opacity="0.85" />
      <rect x="68" y="182" width="182" height="34" rx="10" fill="#F7F8FA" stroke="#E5E7EB" />
      <rect x="68" y="226" width="182" height="34" rx="10" fill="#F7F8FA" stroke="#E5E7EB" />
      <rect x="68" y="274" width="182" height="32" rx="16" fill="#E5E7EB" />
      <rect x="130" y="286" width="58" height="8" rx="4" fill="#626976" />

      {/* Variant B */}
      <rect x="290" y="70" width="222" height="254" rx="18" fill="#111113" />
      <rect x="310" y="90" width="88" height="22" rx="11" fill="#FFFFFF" fillOpacity="0.1" />
      <rect x="324" y="97" width="60" height="8" rx="4" fill="#B9A3FF" />
      <rect x="310" y="130" width="176" height="14" rx="7" fill="#FFFFFF" />
      <rect x="310" y="152" width="130" height="14" rx="7" fill="#FFFFFF" opacity="0.86" />
      <rect x="310" y="182" width="182" height="34" rx="10" fill="#FFFFFF" fillOpacity="0.08" />
      <rect x="310" y="226" width="182" height="34" rx="10" fill="#FFFFFF" fillOpacity="0.08" />
      <rect x="310" y="274" width="182" height="32" rx="16" fill="#F45A0A" />
      <rect x="372" y="286" width="58" height="8" rx="4" fill="#FFFFFF" />

      {/* Result bars */}
      <rect x="48" y="344" width="464" height="44" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="68" y="360" width="86" height="12" rx="6" fill="#D1D5DB" />
      <rect x="170" y="360" width="112" height="12" rx="6" fill="#5B32E6" opacity="0.35" />
      <rect x="298" y="360" width="192" height="12" rx="6" fill="#5B32E6" />
      <circle cx="480" cy="366" r="6" fill="#087A55" />
    </g>
  );
}

function VisibilityArt() {
  return (
    <g>
      {/* Search card */}
      <rect x="48" y="64" width="464" height="72" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="86" cy="100" r="9" stroke="#626976" strokeWidth="2.5" fill="none" />
      <line x1="93" y1="107" x2="100" y2="114" stroke="#626976" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="118" y="88" width="204" height="10" rx="5" fill="#111113" opacity="0.82" />
      <rect x="118" y="106" width="132" height="8" rx="4" fill="#D1D5DB" />
      <rect x="428" y="86" width="64" height="28" rx="14" fill="#5B32E6" />
      <rect x="446" y="96" width="28" height="8" rx="4" fill="#FFFFFF" />

      {/* Search result cards */}
      {[156, 254].map((y, i) => (
        <g key={y}>
          <rect x="48" y={y} width="290" height="82" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
          <rect x="68" y={y + 16} width="44" height="14" rx="7" fill={i === 0 ? "#EDE7FF" : "#FFF0E5"} />
          <rect x="68" y={y + 40} width={170 - i * 24} height="9" rx="4.5" fill="#111113" opacity="0.82" />
          <rect x="68" y={y + 56} width="220" height="7" rx="3.5" fill="#D1D5DB" />
        </g>
      ))}

      {/* Editorial calendar */}
      <rect x="356" y="156" width="156" height="180" rx="16" fill="#111113" />
      <rect x="376" y="176" width="72" height="9" rx="4.5" fill="#FFFFFF" opacity="0.85" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="376" y={200 + i * 24} width="10" height="10" rx="3" fill={i < 3 ? "#B9A3FF" : "#FFFFFF"} opacity={i < 3 ? 1 : 0.18} />
          <rect x="396" y={201 + i * 24} width={102 - (i % 3) * 18} height="8" rx="4" fill="#FFFFFF" opacity={i < 3 ? 0.72 : 0.3} />
        </g>
      ))}

      {/* Authority chip */}
      <rect x="48" y="352" width="290" height="40" rx="14" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="72" cy="372" r="9" fill="#E8F5EF" />
      <path d="M68 372l3 3 5-6" stroke="#087A55" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="90" y="368" width="88" height="8" rx="4" fill="#111113" opacity="0.7" />
      <rect x="190" y="368" width="128" height="8" rx="4" fill="#E5E7EB" />
    </g>
  );
}

function LeadRoutingArt() {
  return (
    <g>
      {/* Inquiry sources */}
      <rect x="40" y="70" width="150" height="62" rx="14" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="66" cy="101" r="12" fill="#F4F1FF" />
      <rect x="62" y="96" width="8" height="10" rx="2" fill="#5B32E6" />
      <rect x="88" y="90" width="78" height="8" rx="4" fill="#111113" opacity="0.8" />
      <rect x="88" y="104" width="52" height="7" rx="3.5" fill="#D1D5DB" />

      <rect x="40" y="150" width="150" height="62" rx="14" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="66" cy="181" r="12" fill="#FFF0E5" />
      <path d="M60 181h12M66 175v12" stroke="#B83D00" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="88" y="170" width="66" height="8" rx="4" fill="#111113" opacity="0.8" />
      <rect x="88" y="184" width="80" height="7" rx="3.5" fill="#D1D5DB" />

      <path d="M190 101c26 0 28 40 54 40M190 181c26 0 28-40 54-40" stroke="#5B32E6" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M244 141h28" stroke="#5B32E6" strokeWidth="2.5" strokeLinecap="round" />

      {/* Routing engine */}
      <circle cx="266" cy="141" r="38" fill="#5B32E6" />
      <circle cx="266" cy="141" r="27" fill="none" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="4 5" />
      <circle cx="254" cy="133" r="6" fill="#FFFFFF" />
      <circle cx="278" cy="133" r="6" fill="#FFFFFF" />
      <circle cx="254" cy="151" r="6" fill="#FFFFFF" />
      <circle cx="278" cy="151" r="6" fill="#FFFFFF" />
      <circle cx="266" cy="142" r="5" fill="#F45A0A" />

      {/* Connector to agents */}
      <path d="M304 141h36" stroke="#5B32E6" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M340 141c18 0 16-56 44-56M340 141c18 0 16 56 44 56" stroke="#5B32E6" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* WhatsApp agent */}
      <rect x="388" y="62" width="132" height="70" rx="16" fill="#111113" />
      <circle cx="414" cy="92" r="13" fill="#25D366" />
      <path d="M408 92l4 4 8-8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="436" y="82" width="64" height="8" rx="4" fill="#FFFFFF" opacity="0.9" />
      <rect x="436" y="96" width="44" height="7" rx="3.5" fill="#FFFFFF" opacity="0.45" />
      <rect x="406" y="112" width="94" height="6" rx="3" fill="#FFFFFF" opacity="0.28" />

      {/* CRM sync */}
      <rect x="388" y="160" width="132" height="82" rx="16" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="404" y="176" width="58" height="8" rx="4" fill="#111113" opacity="0.8" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="412" cy={200 + i * 14} r="4" fill={i === 0 ? "#087A55" : i === 1 ? "#5B32E6" : "#D1D5DB"} />
          <rect x="424" y={196 + i * 14} width={78 - i * 14} height="7" rx="3.5" fill="#D1D5DB" />
        </g>
      ))}

      {/* Status chip */}
      <rect x="106" y="300" width="332" height="58" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="136" cy="329" r="14" fill="#E8F5EF" />
      <path d="M129 329l5 5 9-10" stroke="#087A55" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="162" y="318" width="142" height="9" rx="4.5" fill="#111113" opacity="0.82" />
      <rect x="162" y="335" width="98" height="8" rx="4" fill="#D1D5DB" />
      <rect x="362" y="316" width="56" height="26" rx="13" fill="#F4F1FF" />
      <rect x="376" y="325" width="28" height="7" rx="3.5" fill="#5B32E6" />
    </g>
  );
}
