"use client";

import { useState } from "react";
import { FaCheckCircle, FaChevronDown } from "react-icons/fa";
import { api, utmMeta, ApiClientError } from "@/lib/api";

// Consultation form on /services and /services/[slug]. Posts to the same /leads endpoint as ServiceEnquiryForm.
// Pass `options` to show the "Consultation required for" select, or `interest` to fix the service.
export default function ServicesConsultForm({
  options,
  interest,
  heading,
}: {
  options?: string[];
  interest?: string;
  heading?: React.ReactNode;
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
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Something went wrong. Please try again.",
      );
      setState("idle");
    }
  }

  const field = "input";

  return (
    <div className="mb-8 w-full px-4">
      <div className="rounded-2xl border border-gray-300 bg-white p-4 shadow-xl md:p-8">
        {heading ?? (
          <h2
            style={{ fontFamily: "var(--font-cormorant)" }}
            className="mb-6 text-center text-2xl font-medium italic md:text-4xl"
          >
            Need Help with{" "}
            <span className="font-bold">Registering, Funding,</span> or
            <span className="font-bold"> Growing </span>Your Business?
          </h2>
        )}
        {state === "done" ? (
          <p
            className="flex items-center justify-center gap-2 py-6 text-center font-semibold text-emerald-700"
            role="status"
          >
            <FaCheckCircle aria-hidden /> Thank you! Our expert will call you
            shortly.
          </p>
        ) : (
          <form
            onSubmit={onSubmit}
            className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:gap-6"
          >
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden
            />
            <input
              name="name"
              required
              minLength={2}
              placeholder="Enter Full Name"
              aria-label="Full name"
              autoComplete="name"
              className={field}
            />
            <input
              name="phone"
              type="tel"
              required
              inputMode="numeric"
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              title="10-digit Indian mobile number"
              placeholder="Enter Phone no."
              aria-label="Phone number"
              autoComplete="tel-national"
              className={field}
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Enter Email"
              aria-label="Email"
              autoComplete="email"
              className={field}
            />
            <input
              name="company"
              placeholder="Enter Company Name"
              aria-label="Company name"
              autoComplete="organization"
              className={field}
            />
            {options && (
              <div className="relative md:col-span-2">
                <select
                  name="service"
                  required
                  defaultValue=""
                  aria-label="Consultation required for"
                  className={`${field} cursor-pointer appearance-none pr-10`}
                >
                  <option value="" disabled>
                    Consultation required for
                  </option>
                  {options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                <FaChevronDown
                  aria-hidden
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-600"
                />
              </div>
            )}
            {error && (
              <p
                className="rounded-md bg-red-50 p-2 text-sm text-red-700 md:col-span-2"
                role="alert"
              >
                {error}
              </p>
            )}
            <div className="flex justify-center md:col-span-2">
              <button
                type="submit"
                disabled={state === "sending"}
                className="btn btn-primary w-full max-w-[260px]"
              >
                {state === "sending" ? "Sending..." : "Send Request"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
