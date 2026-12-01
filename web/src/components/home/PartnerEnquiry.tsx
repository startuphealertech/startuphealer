"use client";

import { useRef, useState } from "react";
import { FaCheckCircle, FaHandshake } from "react-icons/fa";
import Modal from "@/components/ui/Modal";
import { api, utmMeta, ApiClientError } from "@/lib/api";

type Field = "name" | "company" | "phone" | "email";
type Errors = Partial<Record<Field, string>>;

const normalisePhone = (v: string) => v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");

// "Become a Partner" button + Partner Enquiry form (Home page → Our Partners). Saved via POST /partner-enquiries.
export default function PartnerEnquiry({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const sending = useRef(false);

  const openForm = () => {
    setStatus("idle");
    setErrors({});
    setFormError("");
    setOpen(true);
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const v = {
      name: String(fd.get("name") || "").trim(),
      company: String(fd.get("company") || "").trim(),
      phone: normalisePhone(String(fd.get("phone") || "")),
      email: String(fd.get("email") || "").trim(),
      message: String(fd.get("message") || "").trim(),
    };

    const errs: Errors = {};
    if (v.name.length < 2) errs.name = "Please enter your name.";
    if (v.company.length < 2) errs.company = "Please enter your company name.";
    if (!v.phone) errs.phone = "Please enter your phone number.";
    if (!v.email) errs.email = "Please enter your email address.";
    let summary = Object.keys(errs).length ? "Please fill in all required fields." : "";
    if (!summary) {
      if (!/^[6-9]\d{9}$/.test(v.phone)) errs.phone = "Please enter a valid 10-digit Indian mobile number.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) errs.email = "Please enter a valid email address.";
      summary = Object.values(errs)[0] ?? "";
    }
    setErrors(errs);
    setFormError(summary);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      await api("/partner-enquiries", {
        method: "POST",
        body: { ...v, message: v.message || undefined, website: String(fd.get("website") || ""), meta: utmMeta() },
      });
      setStatus("done");
    } catch (err) {
      if (err instanceof ApiClientError) {
        const fe: Errors = {};
        err.errors?.forEach((x) => {
          if (["name", "company", "phone", "email"].includes(x.field)) fe[x.field as Field] = x.message;
        });
        setErrors(fe);
        setFormError(err.message);
      } else {
        setFormError("Something went wrong. Please try again.");
      }
      setStatus("idle");
    } finally {
      sending.current = false;
    }
  }

  const input = (name: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`pe-${name}`} className="label">
        {label} <span className="text-red-600">*</span>
      </label>
      <input
        id={`pe-${name}`}
        name={name}
        required
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `pe-${name}-err` : undefined}
        className={`input ${errors[name] ? "!border-red-400" : ""}`}
        {...props}
      />
      {errors[name] && (
        <p id={`pe-${name}-err`} className="mt-1 text-xs font-medium text-red-600">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <>
      <button type="button" onClick={openForm} aria-haspopup="dialog" className="btn btn-primary">
        <FaHandshake aria-hidden /> {label}
      </button>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="pe-title">
        {status === "done" ? (
          <div className="px-6 py-12 text-center sm:px-10" role="status">
            <FaCheckCircle className="mx-auto text-emerald-500" size={56} aria-hidden />
            <h2 id="pe-title" className="mt-4 text-2xl font-bold text-slate-900">
              Thank you for your interest!
            </h2>
            <p className="mt-2 text-slate-600">We have received your partnership enquiry and our team will get in touch with you shortly.</p>
            <button type="button" onClick={() => setOpen(false)} className="btn btn-primary mt-6">
              Close
            </button>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <h2 id="pe-title" className="pr-10 text-2xl font-bold text-slate-900">
              Partner Enquiry
            </h2>
            <p className="mt-2 text-sm text-slate-600">Share a few details about your organisation and we&apos;ll get back to you about partnering with StartupHealer.</p>
            <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="grid gap-4 sm:grid-cols-2">
                {input("name", "Name", { maxLength: 120, autoComplete: "name", placeholder: "Your name" })}
                {input("company", "Company", { maxLength: 160, autoComplete: "organization", placeholder: "Company / organisation" })}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {input("phone", "Phone", { type: "tel", inputMode: "numeric", maxLength: 14, autoComplete: "tel-national", placeholder: "10-digit mobile number" })}
                {input("email", "Email", { type: "email", maxLength: 160, autoComplete: "email", placeholder: "you@company.com" })}
              </div>
              <div>
                <label htmlFor="pe-message" className="label">
                  Message <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <textarea id="pe-message" name="message" rows={4} maxLength={2000} className="input" placeholder="How would you like to partner with us?" />
              </div>
              {formError && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
                  {formError}
                </p>
              )}
              <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="btn btn-primary w-full">
                {status === "sending" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-transparent" aria-hidden /> Sending…
                  </>
                ) : (
                  "Send Partner Enquiry"
                )}
              </button>
            </form>
          </div>
        )}
      </Modal>
    </>
  );
}
