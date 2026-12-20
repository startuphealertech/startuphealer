"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Field, { errId } from "@/components/site/Field";
import Icon from "@/components/site/Icon";
import { api, utmMeta, ApiClientError } from "@/lib/api";
import { JOURNEY_STAGES, SERVICE_CATEGORY_TITLES } from "@/data/home";
import { serviceSections, SPECIFIC_SERVICES, categoryOfService } from "@/data/servicesPage";

const OPEN_EVENT = "open-consultation";

type OpenOptions = {
  /** Pre-selects a service category (one of the 4 category titles). */
  category?: string;
  /** A specific service, e.g. "MSME Certificate" ("Get Started" buttons). Also sets its category. */
  service?: string;
};

/** Open the one site-wide "Book a Free Consultation" popup (header, hero, team, Services page, service pages). */
export const openConsultation = (opts: OpenOptions = {}) => window.dispatchEvent(new CustomEvent<OpenOptions>(OPEN_EVENT, { detail: opts }));

type FieldName = "name" | "phone" | "email" | "stage" | "consent";
type Errors = Partial<Record<FieldName, string>>;

const CATEGORY_PREFIX = "cat:";
const REQUIRED_MSG = "Please fill in all required fields.";

/*
 * Automatic popup: this same form opens by itself 60 s after the visitor arrives and again 60 s after each close
 * (whether it was opened automatically or by a "Book a Free Consultation" button). One timer for the whole site:
 * this component is mounted once in SiteShell and stays mounted across client-side navigation, and the next due
 * time is kept in sessionStorage, so navigating or reloading never restarts or doubles the cycle.
 * It never interrupts: while another popup, the chatbot or a header menu is open, while the visitor is typing in
 * any form field, or while the tab is hidden, it waits and checks again a few seconds later.
 * After a successful booking it stops for the rest of the visit.
 */
const AUTO_INTERVAL_MS = 60_000;
const AUTO_RETRY_MS = 5_000;
const AUTO_DUE_KEY = "sh_consult_auto_due";
const AUTO_BOOKED_KEY = "sh_consult_booked";
const AUTO_HIDDEN_ON = ["/login", "/register", "/profile"]; // pages where a popup would get in the way

const session = {
  get: (k: string) => {
    try {
      return sessionStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      sessionStorage.setItem(k, v);
    } catch {
      /* storage blocked: the cycle still runs for this page view */
    }
  },
};

function pageIsBusy() {
  if (document.hidden || document.body.dataset.modalOpen) return true;
  const otherDialog = Array.from(document.querySelectorAll<HTMLElement>('[role="dialog"]')).some(
    (d) => d.getAttribute("aria-hidden") !== "true" && d.getClientRects().length > 0 && getComputedStyle(d).visibility !== "hidden",
  );
  if (otherDialog) return true; // e.g. the checklist popup
  if (document.querySelector('header [aria-expanded="true"], section[aria-label="StartupHealer chat assistant"]')) return true;
  return !!document.activeElement?.matches("input, textarea, select, [contenteditable='true']"); // filling in a form
}

/** Accepts "98765 43210", "+91 9876543210", "09876543210" → "9876543210" */
const normalisePhone = (v: string) => v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");

function validate(v: { name: string; phone: string; email: string; stage: string; consent: boolean }): { errors: Errors; summary: string } {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!v.phone) errors.phone = "Please enter your phone / WhatsApp number.";
  if (!v.email.trim()) errors.email = "Please enter your email address.";
  if (!v.stage) errors.stage = "Please choose your stage.";
  if (!v.consent) errors.consent = "Please tick this box so we can contact you.";
  if (Object.keys(errors).length) return { errors, summary: REQUIRED_MSG };

  if (!/^[6-9]\d{9}$/.test(v.phone)) errors.phone = "Enter a valid 10-digit number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errors.email = "Enter a valid email address.";
  return { errors, summary: Object.values(errors)[0] ?? "" };
}

const SIDE_POINTS = ["We listen to your business and goals", "We suggest the right services", "You get a clear roadmap"];

// "Book a Free Consultation" popup of the approved design. Saved via POST /consultations
// (validation must match consultationSchema in api/src/validators.js).
export default function ConsultationModal() {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState("");
  const [presetCategory, setPresetCategory] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [formKey, setFormKey] = useState(0);
  const sending = useRef(false);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<OpenOptions>).detail ?? {};
      setService(detail.service && SPECIFIC_SERVICES.includes(detail.service) ? detail.service : "");
      setPresetCategory(detail.category && SERVICE_CATEGORY_TITLES.includes(detail.category) ? detail.category : "");
      setStatus("idle");
      setErrors({});
      setFormError("");
      setFormKey((k) => k + 1); // fresh, empty form each time
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const pathname = usePathname();
  const autoHiddenHere = AUTO_HIDDEN_ON.some((p) => pathname.startsWith(p));

  // Automatic popup timer (see AUTO_INTERVAL_MS above). Runs only while the form is closed; cleared on open,
  // navigation and unmount, so there is never more than one timer.
  useEffect(() => {
    if (open || autoHiddenHere) return;
    let timer = 0;
    const tick = () => {
      if (session.get(AUTO_BOOKED_KEY)) return;
      let due = Number(session.get(AUTO_DUE_KEY));
      if (!due) {
        due = Date.now() + AUTO_INTERVAL_MS;
        session.set(AUTO_DUE_KEY, String(due));
      }
      const wait = due - Date.now();
      if (wait > 0) timer = window.setTimeout(tick, wait);
      else if (pageIsBusy()) timer = window.setTimeout(tick, AUTO_RETRY_MS);
      else openConsultation();
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [open, autoHiddenHere]);

  const close = useCallback(() => {
    session.set(AUTO_DUE_KEY, String(Date.now() + AUTO_INTERVAL_MS)); // next automatic popup 60 s from now
    setOpen(false);
  }, []);

  // One dropdown for both a category ("cat:<title>") and a specific service.
  const serviceChoice = service || (presetCategory ? `${CATEGORY_PREFIX}${presetCategory}` : "");
  const chooseService = (v: string) => {
    const isCategory = v.startsWith(CATEGORY_PREFIX);
    setPresetCategory(isCategory ? v.slice(CATEGORY_PREFIX.length) : "");
    setService(isCategory ? "" : v);
  };

  // Clear a field's error as soon as it is corrected.
  const onChange = (e: React.FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name as FieldName;
    if (!errors[name]) return;
    const next = { ...errors };
    delete next[name];
    setErrors(next);
    if (!Object.keys(next).length) setFormError("");
  };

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
      // The design asks for one specific service; its category is sent as `interest` (as before).
      interest: (service && categoryOfService(service)) || presetCategory,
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
      session.set(AUTO_BOOKED_KEY, "1"); // booked: no more automatic popups this visit
    } catch (err) {
      if (err instanceof ApiClientError) {
        const fieldErrs: Errors = {};
        err.errors?.forEach((x) => {
          if (["name", "phone", "email", "stage", "consent"].includes(x.field)) fieldErrs[x.field as FieldName] = x.message;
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

  const aria = (name: FieldName) => ({ "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errId(`cf-${name}`) });

  return (
    <Modal open={open} onClose={close} labelledBy="cm-title">
      <div className="md-side" aria-hidden="true">
        <span className="md-kick">
          <Icon name="spark" size={14} /> Free consultation
        </span>
        <p className="md-side-h">Talk to a startup expert.</p>
        <ul>
          {SIDE_POINTS.map((p) => (
            <li key={p}>
              <Icon name="checkCircle" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <p className="hand">Your Idea. Our Support.</p>
      </div>
      <div className="md-main">
        {status === "done" ? (
          <div className="md-done" role="status" style={{ display: "block" }}>
            <div className="ok">
              <Icon name="check" size={34} />
            </div>
            <h3 id="cm-title">Thank you! Our startup expert will contact you shortly.</h3>
            <button className="btn btn-s" type="button" onClick={close}>
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="md-head">
              <h2 id="cm-title">Book a Free Consultation</h2>
              <p>Tell us a little about your business and our startup expert will get back to you.</p>
            </div>
            <form key={formKey} className={`md-form${formError ? " has-err" : ""}`} noValidate onSubmit={onSubmit} onChange={onChange}>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden />
              <Field id="cf-name" label="Full Name" required error={errors.name}>
                <input id="cf-name" name="name" required maxLength={120} autoComplete="name" placeholder="Type your name" {...aria("name")} />
              </Field>
              <Field id="cf-phone" label="Phone / WhatsApp Number" required error={errors.phone}>
                <input
                  id="cf-phone"
                  name="phone"
                  required
                  type="tel"
                  inputMode="numeric"
                  maxLength={14}
                  autoComplete="tel"
                  placeholder="10-digit mobile number"
                  {...aria("phone")}
                />
              </Field>
              <Field id="cf-email" label="Email" required full error={errors.email}>
                <input id="cf-email" name="email" required type="email" maxLength={160} autoComplete="email" placeholder="Email address" {...aria("email")} />
              </Field>
              <Field id="cf-stage" label="Where are you in your journey?" required error={errors.stage}>
                <select id="cf-stage" name="stage" required defaultValue="" {...aria("stage")}>
                  <option value="">Choose one</option>
                  {JOURNEY_STAGES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <Field id="cf-service" label="Which service do you need?" optional>
                {/* The 4 categories from the content PDF; each category's specific services are listed under it,
                    so "Get Started" buttons on service pages can pre-select one. */}
                <select id="cf-service" name="service" value={serviceChoice} onChange={(e) => chooseService(e.target.value)}>
                  <option value="">Choose one</option>
                  {serviceSections.map((sec) => [
                    <option key={sec.id} value={`${CATEGORY_PREFIX}${sec.title}`}>
                      {sec.title}
                    </option>,
                    ...sec.services.map((o) => (
                      <option key={o.slug} value={o.name}>
                        {"\u2003"}
                        {o.name}
                      </option>
                    )),
                  ])}
                  <option value="">Not sure yet</option>
                </select>
              </Field>
              <Field id="cf-message" label="Message" optional full>
                <textarea id="cf-message" name="message" rows={3} maxLength={2000} placeholder="Short note about the business" />
              </Field>
              <div className={`fld full${errors.consent ? " bad" : ""}`}>
                <label className="agree">
                  <input type="checkbox" name="consent" required {...aria("consent")} />
                  <span>
                    I agree to be contacted by StartupHealer. <i>*</i>
                  </span>
                </label>
                <span className="f-err" id={errId("cf-consent")}>
                  {errors.consent}
                </span>
              </div>
              <p className="md-msg full" role="alert">
                {formError}
              </p>
              <div className="full">
                <button className="btn btn-p block" type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Book My Free Consultation"} <Icon name="arrow" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </Modal>
  );
}
