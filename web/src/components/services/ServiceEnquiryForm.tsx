"use client";

import { useState } from "react";
import { api, utmMeta, ApiClientError } from "@/lib/api";
import Field from "@/components/site/Field";
import Icon from "@/components/site/Icon";

// "Get a free consultation" card (success story pages), in the approved design's form style (`.ct-form`, `.fld`).
export default function ServiceEnquiryForm({ service }: { service: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    setState("sending");
    try {
      await api("/leads", {
        method: "POST",
        body: {
          name: String(fd.get("name") || ""),
          email: String(fd.get("email") || ""),
          phone: String(fd.get("phone") || "").replace(/\D/g, "").slice(-10),
          message: String(fd.get("message") || "") || undefined,
          interest: service,
          source: "service-enquiry",
          website: String(fd.get("website") || ""),
          meta: utmMeta(),
        },
      });
      setState("done");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Something went wrong.");
      setState("idle");
    }
  }

  return (
    <div className="ct-form sd-form">
      <h2>Get a free consultation</h2>
      <p>For: {service}</p>
      {state === "done" ? (
        <div className="ct-done" role="status" style={{ display: "flex" }}>
          <Icon name="checkCircle" size={22} />
          <span>
            <b>Thank You!</b>
            <small>Our {service} expert will call you within 2 hours.</small>
          </span>
        </div>
      ) : (
        <form onSubmit={onSubmit} className={error ? "has-err" : undefined}>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden />
          <div className="ct-fields">
            <Field id="se-name" label="Full Name" required full>
              <input id="se-name" name="name" required minLength={2} placeholder="John Doe" autoComplete="name" />
            </Field>
            <Field id="se-email" label="Email Address" required full>
              <input id="se-email" name="email" type="email" required placeholder="john@example.com" autoComplete="email" />
            </Field>
            <Field id="se-phone" label="Phone Number" required full>
              <input id="se-phone" name="phone" type="tel" required inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} placeholder="9876543210" autoComplete="tel-national" />
            </Field>
            <Field id="se-msg" label="Message" optional full>
              <textarea id="se-msg" name="message" rows={3} maxLength={2000} placeholder="Tell us about your business..." />
            </Field>
          </div>
          <p className="md-msg" role="alert">
            {error}
          </p>
          <button type="submit" disabled={state === "sending"} aria-busy={state === "sending"} className="btn btn-p block">
            {state === "sending" ? "Sending..." : "Request Callback"} <Icon name="arrow" size={17} />
          </button>
        </form>
      )}
    </div>
  );
}
