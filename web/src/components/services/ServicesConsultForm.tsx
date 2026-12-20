"use client";

import { useState } from "react";
import { api, utmMeta, ApiClientError } from "@/lib/api";
import Field from "@/components/site/Field";
import Icon from "@/components/site/Icon";
import { SERVICE_FORM_COPY } from "@/data/serviceDetails";

// "Want to Apply?" request form on /services/[slug], in the approved design's form style (`.ct-form` card,
// `.fld` fields). Posts to the same /leads endpoint as ServiceEnquiryForm. Pass `options` to show the
// "Consultation required for" select, or `interest` to fix the service.
export default function ServicesConsultForm({
  options,
  interest,
  title = "Want to Apply?",
  text = SERVICE_FORM_COPY.text,
}: {
  options?: string[];
  interest?: string;
  title?: string;
  text?: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    const company = String(fd.get("company") || "").trim();
    setState("sending");
    try {
      await api("/leads", {
        method: "POST",
        body: {
          name: String(fd.get("name") || ""),
          email: String(fd.get("email") || ""),
          phone: String(fd.get("phone") || "")
            .replace(/\D/g, "")
            .slice(-10),
          message: company ? `Company: ${company}` : undefined,
          interest: interest ?? String(fd.get("service") || ""),
          source: "service-enquiry",
          website: String(fd.get("website") || ""),
          meta: utmMeta(),
        },
      });
      setState("done");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Something went wrong. Please try again.");
      setState("idle");
    }
  }

  return (
    <div className="ct-form sd-form" id="apply">
      <h2>{title}</h2>
      <p>{text}</p>
      {state === "done" ? (
        <div className="ct-done" role="status" style={{ display: "flex" }}>
          <Icon name="checkCircle" size={22} />
          <span>
            <b>{SERVICE_FORM_COPY.success.split(". ")[0]}.</b>
            <small>{SERVICE_FORM_COPY.success.split(". ").slice(1).join(". ")}</small>
          </span>
        </div>
      ) : (
        <form onSubmit={onSubmit} className={error ? "has-err" : undefined}>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden />
          <div className="ct-fields">
            <Field id="sd-name" label="Full Name" required full>
              <input id="sd-name" name="name" required minLength={2} placeholder="Your full name" autoComplete="name" />
            </Field>
            <Field id="sd-phone" label="Phone / WhatsApp" required full>
              <input
                id="sd-phone"
                name="phone"
                type="tel"
                required
                inputMode="numeric"
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                title="10-digit Indian mobile number"
                placeholder="10-digit mobile number"
                autoComplete="tel-national"
              />
            </Field>
            <Field id="sd-email" label="Email" required full>
              <input id="sd-email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
            </Field>
            <Field id="sd-company" label="Business Name" optional full>
              <input id="sd-company" name="company" placeholder="Your business name" autoComplete="organization" />
            </Field>
            {options && (
              <Field id="sd-service" label="Consultation required for" required full>
                <select id="sd-service" name="service" required defaultValue="">
                  <option value="" disabled>
                    Choose a service
                  </option>
                  {options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
            )}
          </div>
          <p className="md-msg" role="alert">
            {error}
          </p>
          <button className="btn btn-p block" type="submit" disabled={state === "sending"} aria-busy={state === "sending"}>
            {state === "sending" ? "Sending…" : "Send Request"} <Icon name="arrow" size={17} />
          </button>
        </form>
      )}
    </div>
  );
}
