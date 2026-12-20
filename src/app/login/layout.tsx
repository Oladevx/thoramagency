import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Portal Sign In",
  description: "Sign in to your Thoram Group client portal account.",
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
