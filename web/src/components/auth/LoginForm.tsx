"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, ApiClientError, type User } from "@/lib/api";
import { useAuth } from "@/components/AuthProvider";
import { safeNext } from "@/lib/redirect";
import { site } from "@/data/site";
import Field from "@/components/site/Field";
import Icon from "@/components/site/Icon";
import PasswordInput from "./PasswordInput";

/**
 * Login form of the approved design (login popup). Used by the header popup (components/auth/LoginModal)
 * and the /login page. Signs in via POST /auth/login, then goes to ?next=… or to /admin (admins) / /profile.
 * `idPrefix` keeps element ids unique when both are on the same page.
 */
export default function LoginForm({ idPrefix = "lg", titleTag: Title = "h2", onDone }: { idPrefix?: string; titleTag?: "h1" | "h2"; onDone?: () => void }) {
  const router = useRouter();
  const { setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [forgot, setForgot] = useState(false);
  const [bad, setBad] = useState<{ email?: string; password?: string }>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "").trim();
    const password = String(fd.get("password") || "");
    const errs = {
      email: !email ? "Please enter your email address." : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "Enter a valid email address." : undefined,
      password: password ? undefined : "Please enter your password.",
    };
    setBad(errs);
    if (errs.email || errs.password) return setError("Please fill in all fields");
    setLoading(true);
    try {
      const { user } = await api<{ user: User }>("/auth/login", {
        method: "POST",
        body: { email, password, remember: fd.get("remember") === "on" },
      });
      setUser(user);
      onDone?.();
      router.replace(safeNext(user.role === "admin" ? "/admin" : "/profile"));
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Login failed");
      setLoading(false);
    }
  }

  const id = (n: string) => `${idPrefix}-${n}`;

  return (
    <>
      <div className="md-head lg-head">
        <Image src="/images/logo-transparent.png" alt="" width={284} height={160} />
        <Title id={id("title")}>Welcome back</Title>
        <p>Log in to your {site.name} account.</p>
      </div>
      <form className={`lg-form${error ? " has-err" : ""}`} noValidate onSubmit={onSubmit}>
        <Field id={id("email")} label="Email" error={bad.email}>
          <div className="inp-ic">
            <Icon name="mail" />
            <input id={id("email")} name="email" type="email" required autoComplete="email" placeholder="you@example.com" aria-invalid={bad.email ? true : undefined} />
          </div>
        </Field>
        <Field id={id("pw")} label="Password" error={bad.password}>
          <PasswordInput
            id={id("pw")}
            name="password"
            required
            autoComplete="current-password"
            placeholder="Your password"
            aria-invalid={bad.password ? true : undefined}
          />
        </Field>
        <div className="lg-row">
          <label className="agree">
            <input type="checkbox" name="remember" defaultChecked />
            <span>Remember me</span>
          </label>
          <button type="button" className="lnk" onClick={() => setForgot(true)}>
            Forgot password?
          </button>
        </div>
        {forgot && (
          <p className="lg-note" role="status">
            <Icon name="clock" size={14} /> Password reset via email OTP is coming soon. Meanwhile, please contact {site.email}.
          </p>
        )}
        {error && (
          <p className="md-msg" role="alert">
            {error}
          </p>
        )}
        <button className="btn btn-p block" type="submit" disabled={loading} aria-busy={loading}>
          {loading ? "Logging in…" : "Log In"} <Icon name="arrow" />
        </button>
        <p className="lg-alt">
          New to {site.name}?{" "}
          <Link className="lnk" href="/register" onClick={onDone}>
            Create an account
          </Link>
        </p>
      </form>
    </>
  );
}
