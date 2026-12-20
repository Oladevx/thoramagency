"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, ArrowRight, Loader2, Lock, Mail } from "lucide-react";

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setSubmitting(true);

    try {
      await signup(email, password);
      router.push("/portal");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-surface-secondary">
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-center px-5 py-16 sm:px-8 sm:py-24">
        <div className="w-full max-w-md rounded-2xl border border-line bg-white p-7 shadow-soft-sm sm:p-9">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand">
              Client portal
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-content">
              Create your portal account
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-content-secondary">
              Register to access your project workspace after your engagement
              has been set up.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-2.5 rounded-xl border border-danger/25 bg-[#FEF2F2] p-3.5 text-sm text-danger"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-5" noValidate>
            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-sm font-semibold text-content"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-content-muted"
                  aria-hidden="true"
                />
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="block min-h-12 w-full rounded-xl border border-line-strong bg-white py-3 pl-11 pr-4 text-base text-content placeholder:text-content-muted/75 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="mb-1.5 block text-sm font-semibold text-content"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-content-muted"
                  aria-hidden="true"
                />
                <input
                  id="signup-password"
                  name="new-password"
                  type="password"
                  required
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="block min-h-12 w-full rounded-xl border border-line-strong bg-white py-3 pl-11 pr-4 text-base text-content placeholder:text-content-muted/75 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="signup-confirm-password"
                className="mb-1.5 block text-sm font-semibold text-content"
              >
                Confirm password
              </label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-content-muted"
                  aria-hidden="true"
                />
                <input
                  id="signup-confirm-password"
                  name="confirm-password"
                  type="password"
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className="block min-h-12 w-full rounded-xl border border-line-strong bg-white py-3 pl-11 pr-4 text-base text-content placeholder:text-content-muted/75 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-base font-semibold text-white transition-colors duration-200 hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <span>{submitting ? "Creating account…" : "Create account"}</span>
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </form>

          <div className="mt-7 border-t border-line pt-5 text-center text-sm text-content-secondary">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-brand underline underline-offset-2 hover:text-brand-dark"
            >
              Sign in instead
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
