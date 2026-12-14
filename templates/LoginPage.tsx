import { useState, type FormEvent } from "react";
import { Navigate, useLocation } from "react-router-dom";

import ReleaseFooter from "@/components/ReleaseFooter";
import { useAuth } from "@/lib/auth/AuthContext";

export default function LoginPage() {
  const { status, signIn } = useAuth();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from || "/";

  const [employeeNumber, setEmployeeNumber] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (status === "authenticated") {
    return <Navigate to={from} replace />;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await signIn(employeeNumber, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="cover">
      <div className="cover-card">
        <img
          className="brand-mark"
          src="/harrisons-mark.png"
          alt="Harrisons"
          width={48}
          height={48}
        />
        <h1>Harrisons Sabah Sdn Bhd</h1>
        <p>
          CreditCheckApp — receivables aging and credit monitoring. Sign in with
          your Leave App employee number.
        </p>
        <form className="hrs-form" onSubmit={onSubmit}>
          <label className="field">
            Employee number
            <input
              autoComplete="username"
              value={employeeNumber}
              onChange={(e) => setEmployeeNumber(e.target.value)}
              placeholder="e.g. 12345"
              required
              disabled={submitting || status === "loading"}
            />
          </label>
          <label className="field">
            Password
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={submitting || status === "loading"}
            />
          </label>
          {error ? (
            <p className="banner" role="alert">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            className="hrs-btn"
            disabled={submitting || status === "loading"}
          >
            {submitting || status === "loading" ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="note">
          Password reset is managed in Leave App. The first employee to sign in
          becomes super admin for this app.
        </p>
      </div>
      <ReleaseFooter fullBleed />
    </main>
  );
}
