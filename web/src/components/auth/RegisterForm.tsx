"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, ApiClientError, type User } from "@/lib/api";
import { useAuth } from "@/components/AuthProvider";
import Field from "@/components/site/Field";
import Icon from "@/components/site/Icon";
import PasswordInput from "./PasswordInput";

function strength(p: string) {
  let s = 0;
  if (p.length >= 6) s++;
  if (p.length >= 10) s++;
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return Math.min(4, s);
}
const strengthLabel = ["Too short", "Weak", "Okay", "Good", "Strong"];

// Create-account form (POST /auth/register), styled like the design's login popup.
export default function RegisterForm() {
  const router = useRouter();
  const { setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [pwd, setPwd] = useState("");

  function validate(d: Record<string, string>) {
    const e: Record<string, string> = {};
    if (!d.firstName.trim()) e.firstName = "Please enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(d.email)) e.email = "Please enter a valid email address";
    if (!/^[6-9]\d{9}$/.test(d.contactNumber)) e.contactNumber = "Please enter a valid 10-digit contact number";
    if (d.password.length < 6) e.password = "Password must be at least 6 characters long";
    if (d.password !== d.confirmPassword) e.confirmPassword = "Passwords do not match";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setFormError("");
    const fd = new FormData(ev.currentTarget);
    const d = {
      firstName: String(fd.get("firstName") || "").trim(),
      lastName: String(fd.get("lastName") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      contactNumber: String(fd.get("contactNumber") || "").replace(/\D/g, "").slice(-10),
      password: String(fd.get("password") || ""),
      confirmPassword: String(fd.get("confirmPassword") || ""),
    };
    const e = validate(d);
    if (fd.get("terms") !== "on") e.terms = "Please accept the terms to continue";
    setErrors(e);
    if (Object.keys(e).length) return setFormError(Object.values(e)[0]);

    setLoading(true);
    try {
      const { user } = await api<{ user: User }>("/auth/register", { method: "POST", body: d });
      try {
        sessionStorage.setItem("sh_welcome", "1"); // tells /profile to open the profile wizard
      } catch {}
      setUser(user);
      router.replace("/profile");
      router.refresh();
    } catch (err) {
      if (err instanceof ApiClientError) {
        if (err.errors?.length) setErrors(Object.fromEntries(err.errors.map((x) => [x.field, x.message])));
        setFormError(err.message);
      } else setFormError("Registration failed");
      setLoading(false);
    }
  }

  const s = strength(pwd);

  return (
    <>
      <div className="md-head lg-head">
        <Image src="/images/logo-transparent.png" alt="" width={284} height={160} />
        <h1>Create your account</h1>
        <p>Join StartupHealer and get expert help for registrations, compliance and funding.</p>
      </div>
      <form onSubmit={onSubmit} className={`md-form${formError ? " has-err" : ""}`} noValidate>
        <Field id="rg-first" label="First Name" required error={errors.firstName}>
          <input id="rg-first" name="firstName" autoComplete="given-name" placeholder="First name" aria-invalid={!!errors.firstName} />
        </Field>
        <Field id="rg-last" label="Last Name" optional>
          <input id="rg-last" name="lastName" autoComplete="family-name" placeholder="Last name" />
        </Field>
        <Field id="rg-email" label="Email" required full error={errors.email}>
          <div className="inp-ic">
            <Icon name="mail" />
            <input id="rg-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} />
          </div>
        </Field>
        <Field id="rg-phone" label="Contact Number" required full error={errors.contactNumber}>
          <div className="inp-ic">
            <Icon name="phone" />
            <input
              id="rg-phone"
              name="contactNumber"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              autoComplete="tel-national"
              placeholder="10-digit mobile number"
              aria-invalid={!!errors.contactNumber}
            />
          </div>
        </Field>
        <Field id="rg-pw" label="Password" required error={errors.password}>
          <PasswordInput id="rg-pw" name="password" autoComplete="new-password" value={pwd} onChange={(e) => setPwd(e.target.value)} aria-invalid={!!errors.password} />
          {pwd && (
            <span className="pw-meter" data-s={s}>
              {[0, 1, 2, 3].map((i) => (
                <i key={i} className={i < s ? "on" : ""} />
              ))}
              <small>{strengthLabel[s]}</small>
            </span>
          )}
        </Field>
        <Field id="rg-pw2" label="Confirm Password" required error={errors.confirmPassword}>
          <PasswordInput id="rg-pw2" name="confirmPassword" autoComplete="new-password" aria-invalid={!!errors.confirmPassword} />
        </Field>
        <div className={`fld full${errors.terms ? " bad" : ""}`}>
          <label className="agree">
            <input type="checkbox" name="terms" defaultChecked />
            <span>I agree to StartupHealer&apos;s terms and to be contacted about my account.</span>
          </label>
        </div>
        <p className="md-msg full" role="alert">
          {formError}
        </p>
        <div className="full">
          <button type="submit" disabled={loading} aria-busy={loading} className="btn btn-p block">
            {loading ? "Processing…" : "Create an account"} <Icon name="arrow" />
          </button>
        </div>
        <p className="lg-alt full">
          Already have an account?{" "}
          <Link className="lnk" href="/login">
            Log in
          </Link>
        </p>
      </form>
    </>
  );
}
