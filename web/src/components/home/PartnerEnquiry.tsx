"use client";

import { useRef, useState } from "react";
import Modal from "@/components/ui/Modal";
import Field, { errId } from "@/components/site/Field";
import Icon from "@/components/site/Icon";
import { api, utmMeta, ApiClientError } from "@/lib/api";

type FieldName = "name" | "company" | "phone" | "email";
type Errors = Partial<Record<FieldName, string>>;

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
          if (["name", "company", "phone", "email"].includes(x.field)) fe[x.field as FieldName] = x.message;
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

  const input = (name: FieldName, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <Field id={`pe-${name}`} label={label} required error={errors[name]}>
      <input
        id={`pe-${name}`}
        name={name}
        required
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errId(`pe-${name}`)}
        {...props}
      />
    </Field>
  );

  return (
    <>
      <button type="button" onClick={openForm} aria-haspopup="dialog" className="btn btn-s">
        {label} <Icon name="arrow" size={17} />
      </button>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="pe-title" size="sm">
        {status === "done" ? (
          <div className="md-done" role="status" style={{ display: "block" }}>
            <div className="ok">
              <Icon name="check" size={34} />
            </div>
            <h3 id="pe-title">Thank you for your interest!</h3>
            <p className="note">We have received your partnership enquiry and our team will get in touch with you shortly.</p>
            <button type="button" onClick={() => setOpen(false)} className="btn btn-s">
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="md-head">
              <h2 id="pe-title">Partner Enquiry</h2>
              <p>Share a few details about your organisation and we&apos;ll get back to you about partnering with StartupHealer.</p>
            </div>
            <form onSubmit={onSubmit} noValidate className={`md-form${formError ? " has-err" : ""}`}>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden />
              {input("name", "Name", { maxLength: 120, autoComplete: "name", placeholder: "Your name" })}
              {input("company", "Company", { maxLength: 160, autoComplete: "organization", placeholder: "Company / organisation" })}
              {input("phone", "Phone", { type: "tel", inputMode: "numeric", maxLength: 14, autoComplete: "tel-national", placeholder: "10-digit mobile number" })}
              {input("email", "Email", { type: "email", maxLength: 160, autoComplete: "email", placeholder: "you@company.com" })}
              <Field id="pe-message" label="Message" optional full>
                <textarea id="pe-message" name="message" rows={4} maxLength={2000} placeholder="How would you like to partner with us?" />
              </Field>
              <p className="md-msg full" role="alert">
                {formError}
              </p>
              <div className="full">
                <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="btn btn-p block">
                  {status === "sending" ? "Sending…" : "Send Partner Enquiry"} <Icon name="arrow" />
                </button>
              </div>
            </form>
          </>
        )}
      </Modal>
    </>
  );
}
