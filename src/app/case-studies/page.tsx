import type { Metadata } from "next";
import CaseStudiesClient from "./CaseStudiesClient";

export const metadata: Metadata = {
  title: "Case Studies & Impact — Thoram Group",
  description:
    "Explore shipped production platforms by Thoram Group: EduThoramOS, D-Wealth CRM, ScaleWealth Estate, Nissie Shelters, and Manna Bible.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Case Studies & Impact — Thoram Group",
    description:
      "Real products and measured outcomes across EdTech, PropTech, Admissions CRM, and Mobile Engineering.",
    url: "/case-studies",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Thoram Group Case Studies" }],
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesClient />;
}
