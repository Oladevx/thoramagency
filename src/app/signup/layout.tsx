import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create a Client Portal Account",
  description: "Register for a Thoram Group client portal account.",
  robots: { index: false, follow: false },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
