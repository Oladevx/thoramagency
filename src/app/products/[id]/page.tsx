import ProductClient from "./ProductClient";

export function generateStaticParams() {
  return [
    { id: "eduthoram-os" },
    { id: "proptech-crm" },
    { id: "careflow-suite" },
    { id: "directstay-engine" },
    { id: "manna-mobile" },
    { id: "growth-os" },
    { id: "ai-sales-engine" },
    { id: "conversion-lab" },
    { id: "brand-visibility" },
    { id: "automation-studio" },
  ];
}

export default function ProductDetailPage() {
  return <ProductClient />;
}
