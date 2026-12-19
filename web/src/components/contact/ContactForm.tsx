"use client";

import { useEffect, useRef, useState } from "react";
import { api, ApiClientError } from "@/lib/api";
import { serviceSections } from "@/data/servicesPage";
import Field, { errId } from "@/components/site/Field";
import Icon from "@/components/site/Icon";

const TOPICS = [
  { value: "consultation", label: "Free consultation" },
  { value: "service", label: "A specific service" },
  { value: "partnership", label: "Become a Partner" },
  { value: "other", label: "Something else" },
];

type FieldName = "name" | "phone" | "email" | "topic" | "message" | "agree";
type Errors = Partial<Record<FieldName, string>>;

function validate(d: Record<FieldName, string>): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[6-9]\d{9}$/.test(d.phone)) e.phone = "Enter a valid 10-digit number.";
  if (!/^\S+@\S+\.\S+$/.test(d.email)) e.email = "Enter a valid email address.";
  if (!d.topic) e.topic = "Please choose a topic.";
  if (d.message.trim().length < 5) e.message = "Please write a short message.";
  if (d.agree !== "on") e.agree = "Please tick this box so we can contact you.";
  return e;
}

// "Send us a message" form of the approved design. Posts to POST /api/v1/contact (unchanged API): the
// chosen topic is sent at the top of the message. `/contact?topic=partnership` pre-selects the topic.
export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const topicRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic");
    if (t && topicRef.current && TOPICS.some((x) => x.value === t)) topicRef.current.value = t;
  }, []);

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "sending") return;
    setFormError("");
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? "");
    const d = {
      name: get("name").trim(),
      phone: get("phone").replace(/\D/g, "").slice(-10),
      email: get("email").trim(),
      topic: get("topic"),
      message: get("message").trim(),
      agree: get("agree"),
    };
    const e = validate(d);
    setErrors(e);
    if (Object.keys(e).length) {
      setFormError("Please fill in all required fields.");
      form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus();
      return;
    }

    const topic = TOPICS.find((t) => t.value === d.topic)?.label ?? d.topic;
    setStatus("sending");
    try {
      await api("/contact", {
        method: "POST",
        body: {
          name: d.name,
          email: d.email,
          phone: d.phone,
          service: get("service") || undefined,
          message: `Topic: ${topic}\n\n${d.message}`,
          website: get("website"),
        },
      });
      form.reset();
      setStatus("done");
    } catch (err) {
      if (err instanceof ApiClientError) {
        const fe: Errors = {};
        err.errors?.forEach((x) => {
          if (["name", "phone", "email", "message"].includes(x.field)) fe[x.field as FieldName] = x.message;
        });
        setErrors(fe);
        setFormError(err.message);
      } else setFormError("Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  const clear = (ev: React.FormEvent<HTMLFormElement>) => {
    const n = (ev.target as HTMLInputElement).name as FieldName;
    if (errors[n]) setErrors((prev) => ({ ...prev, [n]: undefined }));
  };
  const described = (k: FieldName) => (errors[k] ? errId(`ct-${k}`) : undefined);

  return (
    <form className={`ct-form rv${formError ? " has-err" : ""}${status === "done" ? " sent" : ""}`} id="contact-form" noValidate onSubmit={onSubmit} onChange={clear}>
      <h2>Send us a message</h2>
      <p>We usually respond quickly during office hours.</p>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden />
      <div className="ct-fields">
        <Field id="ct-name" label="Full Name" required error={errors.name}>
          <input id="ct-name" name="name" required maxLength={120} autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.name} aria-describedby={described("name")} />
        </Field>
        <Field id="ct-phone" label="Phone / WhatsApp" required error={errors.phone}>
          <input
            id="ct-phone"
            name="phone"
            required
            type="tel"
            inputMode="numeric"
            maxLength={14}
            autoComplete="tel-national"
            placeholder="10-digit mobile number"
            aria-invalid={!!errors.phone}
            aria-describedby={described("phone")}
          />
        </Field>
        <Field id="ct-email" label="Email" required full error={errors.email}>
          <input id="ct-email" name="email" required type="email" maxLength={160} autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={described("email")} />
        </Field>
        <Field id="ct-topic" label="Topic" required error={errors.topic}>
          <select ref={topicRef} id="ct-topic" name="topic" required defaultValue="" aria-invalid={!!errors.topic} aria-describedby={described("topic")}>
            <option value="">Choose a topic</option>
            {TOPICS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="ct-service" label="Service" optional>
          <select id="ct-service" name="service" defaultValue="">
            <option value="">Choose a service</option>
            {serviceSections.map((s) => (
              <optgroup key={s.id} label={s.title}>
                {s.services.map((o) => (
                  <option key={o.slug}>{o.name}</option>
                ))}
              </optgroup>
            ))}
            <option>Not sure yet</option>
          </select>
        </Field>
        <Field id="ct-message" label="Message" required full error={errors.message}>
          <textarea id="ct-message" name="message" rows={4} required maxLength={3900} placeholder="How can we help?" aria-invalid={!!errors.message} aria-describedby={described("message")} />
        </Field>
        <div className={`fld full${errors.agree ? " bad" : ""}`}>
          <label className="agree">
            <input type="checkbox" name="agree" required aria-invalid={!!errors.agree} aria-describedby={described("agree")} />
            <span>
              I agree to be contacted by StartupHealer about my enquiry. <i>*</i>
            </span>
          </label>
          <span className="f-err" id={errId("ct-agree")}>
            {errors.agree}
          </span>
        </div>
      </div>
      <p className="md-msg" role="alert">
        {formError}
      </p>
      <button className="btn btn-p block" type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Message"} <Icon name="arrow" />
      </button>
      {status === "done" && (
        <div className="ct-done" role="status">
          <Icon name="checkCircle" size={22} />
          <span>
            <b>Thank you! Our team will contact you shortly.</b>
          </span>
        </div>
      )}
    </form>
  );
}
