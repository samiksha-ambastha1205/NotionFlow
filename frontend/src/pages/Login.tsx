import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { extractErrorMessage } from "../api/client";
import { VillageMascot } from "../components/VillageMascot";
import { HillsBackdrop } from "../components/HillsBackdrop";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-canvas-light dark:bg-canvas-dark px-4">
      <HillsBackdrop compact />

      <div className="relative z-10 w-full max-w-sm animate-fadeIn">
        <div className="mx-auto mb-2 h-28 w-28">
          <VillageMascot className="h-full w-full" />
        </div>
        <Link to="/" className="mx-auto mb-6 flex w-fit items-center gap-2">
          <span className="font-display text-lg tracking-wide text-ink-light dark:text-ink-dark">NotionFlow</span>
        </Link>

        <div className="card p-7">
          <h1 className="font-display text-2xl text-ink-light dark:text-ink-dark">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-light dark:text-muted-dark">The lanterns are lit — pick up where you left off.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-light dark:text-muted-dark">Email</label>
              <input
                type="email"
                required
                className="input-field"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-light dark:text-muted-dark">Password</label>
              <input
                type="password"
                required
                className="input-field"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-danger/10 px-3 py-2 text-sm text-danger" role="alert">
                {error}
              </p>
            )}

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
              {isSubmitting ? "Logging in…" : "Log in"}
            </button>
          </form>
        </div>

        <p className="mt-5 text-center text-sm text-muted-light dark:text-muted-dark">
          New to NotionFlow?{" "}
          <Link to="/signup" className="font-medium text-accent hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
