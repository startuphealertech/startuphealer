"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FaCheckCircle, FaPhoneAlt, FaTimes, FaWhatsapp } from "react-icons/fa";
import Modal from "@/components/ui/Modal";
import { api, utmMeta, ApiClientError } from "@/lib/api";
import { JOURNEY_STAGES, SERVICE_CATEGORY_TITLES } from "@/data/home";
import { site, whatsappLink } from "@/data/site";
import { SPECIFIC_SERVICES, categoryOfService } from "@/data/servicesPage";

const OPEN_EVENT = "open-consultation";

type OpenOptions = {
  /** Pre-selects "Which service do you need?" (one of the 4 category titles). */
  category?: string;
  /** A specific service, e.g. "MSME Certificate" ("Get Started" buttons). Also pre-selects its category. */
  service?: string;
};

/** Open the one site-wide "Book a Free Consultation" popup (header, hero, team, Services page, service pages). */
export const openConsultation = (opts: OpenOptions = {}) => window.dispatchEvent(new CustomEvent<OpenOptions>(OPEN_EVENT, { detail: opts }));

type Field = "name" | "phone" | "email" | "stage" | "consent";
type Errors = Partial<Record<Field, string>>;

const REQUIRED_MSG = "Please fill in all required fields.";
const SUCCESS_MSG = "Thank you! Our startup expert will contact you shortly.";

/** Accepts "98765 43210", "+91 9876543210", "09876543210" → "9876543210" */
const normalisePhone = (v: string) => v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");

function validate(v: { name: string; phone: string; email: string; stage: string; consent: boolean }): { errors: Errors; summary: string } {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!v.phone) errors.phone = "Please enter your phone / WhatsApp number.";
  if (!v.email.trim()) errors.email = "Please enter your email address.";
  if (!v.stage) errors.stage = "Please choose where you are in your journey.";
  if (!v.consent) errors.consent = "Please agree to be contacted.";
  if (Object.keys(errors).length) return { errors, summary: REQUIRED_MSG };

  if (!/^[6-9]\d{9}$/.test(v.phone)) errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errors.email = "Please enter a valid email address.";
  return { errors, summary: Object.values(errors)[0] ?? "" };
}

export default function ConsultationModal() {
  const [open, setOpen] = useState(false);
  const [interest, setInterest] = useState("");
  const [service, setService] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const sending = useRef(false);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<OpenOptions>).detail ?? {};
      const svc = detail.service && SPECIFIC_SERVICES.includes(detail.service) ? detail.service : "";
      const cat = (svc && categoryOfService(svc)) || detail.category || "";
      setService(svc);
      setInterest(SERVICE_CATEGORY_TITLES.includes(cat) ? cat : "");
      setStatus("idle");
      setErrors({});
      setFormError("");
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return; // prevent double submits
    const form = e.currentTarget;
    const fd = new FormData(form);
    const values = {
      name: String(fd.get("name") || "").trim(),
      phone: normalisePhone(String(fd.get("phone") || "")),
      email: String(fd.get("email") || "").trim(),
      stage: String(fd.get("stage") || ""),
      interest: String(fd.get("interest") || ""),
      service,
      message: String(fd.get("message") || "").trim(),
      consent: fd.get("consent") === "on",
    };
    const { errors: errs, summary } = validate(values);
    setErrors(errs);
    setFormError(summary);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      await api("/consultations", {
        method: "POST",
        body: {
          ...values,
          message: values.message || undefined,
          website: String(fd.get("website") || ""),
          meta: utmMeta(),
        },
      });
      setStatus("done");
    } catch (err) {
      if (err instanceof ApiClientError) {
        const fieldErrs: Errors = {};
        err.errors?.forEach((x) => {
          if (["name", "phone", "email", "stage", "consent"].includes(x.field)) fieldErrs[x.field as Field] = x.message;
        });
        setErrors(fieldErrs);
        setFormError(err.message);
      } else {
        setFormError("Something went wrong. Please try again.");
      }
      setStatus("idle");
    } finally {
      sending.current = false;
    }
  }

  const fieldProps = (name: Field) => ({
    name,
    id: `cf-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cf-${name}-err` : undefined,
  });
  const err = (name: Field) =>
    errors[name] ? (
      <p id={`cf-${name}-err`} className="mt-1 text-xs font-medium text-red-600">
        {errors[name]}
      </p>
    ) : null;
  const inputCls = (name: Field) => `input ${errors[name] ? "!border-red-400" : ""}`;

  return (
    <Modal open={open} onClose={close} labelledBy="cf-title">
      {status === "done" ? (
        <div className="px-6 py-12 text-center sm:px-10" role="status">
          <FaCheckCircle className="mx-auto text-emerald-500" size={56} aria-hidden />
          <h2 id="cf-title" className="mt-4 text-2xl font-bold text-slate-900">
            Request received
          </h2>
          <p className="mt-2 text-slate-600">{SUCCESS_MSG}</p>
          <button type="button" onClick={close} className="btn btn-primary mt-6">
            Close
          </button>
        </div>
      ) : (
        <div className="p-6 sm:p-8">
          <h2 id="cf-title" className="pr-10 text-2xl font-bold text-slate-900">
            Book a Free Consultation
          </h2>
          <p className="mt-2 text-sm text-slate-600">Tell us a little about your business and our startup expert will get back to you.</p>

          <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div>
              <label htmlFor="cf-name" className="label">
                Full Name <span className="text-red-600">*</span>
              </label>
              <input {...fieldProps("name")} required maxLength={120} autoComplete="name" className={inputCls("name")} placeholder="Your full name" />
              {err("name")}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cf-phone" className="label">
                  Phone / WhatsApp Number <span className="text-red-600">*</span>
                </label>
                <input
                  {...fieldProps("phone")}
                  type="tel"
                  inputMode="numeric"
                  required
                  maxLength={14}
                  autoComplete="tel-national"
                  className={inputCls("phone")}
                  placeholder="10-digit mobile number"
                />
                {err("phone")}
              </div>
              <div>
                <label htmlFor="cf-email" className="label">
                  Email <span className="text-red-600">*</span>
                </label>
                <input {...fieldProps("email")} type="email" required maxLength={160} autoComplete="email" className={inputCls("email")} placeholder="you@company.com" />
                {err("email")}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cf-stage" className="label">
                  Where are you in your journey? <span className="text-red-600">*</span>
                </label>
                <select {...fieldProps("stage")} required defaultValue="" className={inputCls("stage")}>
                  <option value="" disabled>
                    Select your stage
                  </option>
                  {JOURNEY_STAGES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                {err("stage")}
              </div>
              <div>
                <label htmlFor="cf-interest" className="label">
                  Which service do you need? <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <select
                  id="cf-interest"
                  name="interest"
                  value={interest}
                  onChange={(e) => {
                    setInterest(e.target.value);
                    // A pre-selected specific service only stays while its own category is chosen.
                    if (service && categoryOfService(service) !== e.target.value) setService("");
                  }}
                  className="input"
                >
                  <option value="">Not sure yet</option>
                  {SERVICE_CATEGORY_TITLES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                {service && (
                  <p className="mt-2 inline-flex max-w-full items-center gap-2 rounded-full bg-emerald-50 py-1 pl-3 pr-1 text-xs font-semibold text-emerald-800">
                    <span className="truncate">Selected: {service}</span>
                    <button
                      type="button"
                      onClick={() => setService("")}
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full hover:bg-emerald-100"
                      aria-label={`Remove selected service ${service}`}
                    >
                      <FaTimes size={10} aria-hidden />
                    </button>
                  </p>
                )}
              </div>
            </div>
            <div>
              <label htmlFor="cf-message" className="label">
                Message <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <textarea id="cf-message" name="message" rows={3} maxLength={2000} className="input" placeholder="Tell us briefly what you need help with" />
            </div>
            <div>
              <label className="flex items-start gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  {...fieldProps("consent")}
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
                />
                <span>
                  I agree to be contacted by StartupHealer. <span className="text-red-600">*</span>
                </span>
              </label>
              {err("consent")}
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
                "Book My Free Consultation"
              )}
            </button>
          </form>

          {/* Optional second choice (content document, "Talk to a Startup Expert"): chat on WhatsApp or call. */}
          <div className="mt-5 flex flex-col items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600 sm:flex-row sm:justify-center sm:gap-4">
            <span>Prefer to talk now?</span>
            <span className="flex gap-4">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline">
                <FaWhatsapp aria-hidden /> WhatsApp us
              </a>
              <a href={site.phoneHref} className="inline-flex items-center gap-1.5 font-semibold text-navy-900 hover:underline">
                <FaPhoneAlt aria-hidden /> Call {site.phone}
              </a>
            </span>
          </div>
        </div>
      )}
    </Modal>
  );
}
