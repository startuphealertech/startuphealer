"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { FaExternalLinkAlt, FaFacebookF, FaImage, FaInstagram, FaLinkedinIn, FaTrash, FaUpload } from "react-icons/fa";
import { api, ApiClientError } from "@/lib/api";
import { Panel, fmtDate } from "@/components/admin/ui";
import { mergeCompany, type CompanyDetails } from "@/data/company";
import { refreshCompany } from "@/app/admin/settings/actions";

// Admin → Company Details: company name, tagline, description, contact details, address, business hours, social links
// and logo shown in the website footer. Saved to the API (MongoDB `sitecontents`, key "company"); the website falls back
// to src/data/company.ts while nothing is saved. Validation here mirrors the API (api/src/validators.js).

type FieldKey = "name" | "tagline" | "description" | "email" | "phone" | "address" | "hours" | "socials.facebook" | "socials.instagram" | "socials.linkedin";
type Errors = Partial<Record<FieldKey, string>>;

const LOGO_TYPES = ["image/png", "image/jpeg", "image/webp"];
const LOGO_MAX = 512 * 1024;
const SOCIAL_HOSTS: Record<"facebook" | "instagram" | "linkedin", { label: string; hosts: string[] }> = {
  facebook: { label: "Facebook", hosts: ["facebook.com", "fb.com"] },
  instagram: { label: "Instagram", hosts: ["instagram.com"] },
  linkedin: { label: "LinkedIn", hosts: ["linkedin.com"] },
};

function validate(c: CompanyDetails): Errors {
  const e: Errors = {};
  const req = (k: FieldKey, v: string, label: string, max: number) => {
    if (!v.trim()) e[k] = `${label} is required`;
    else if (v.trim().length > max) e[k] = `${label} is too long (max ${max})`;
  };
  req("name", c.name, "Company name", 80);
  req("tagline", c.tagline, "Company tagline", 200);
  if (c.description.trim().length > 600) e.description = "Company description is too long (max 600)";
  if (!c.email.trim()) e.email = "Contact email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim())) e.email = "Please enter a valid email address";
  const digits = c.phone.replace(/\D/g, "");
  if (!c.phone.trim()) e.phone = "Contact phone number is required";
  else if (!/^\+?[\d\s()-]+$/.test(c.phone.trim()) || digits.length < 10 || digits.length > 15)
    e.phone = "Please enter a valid phone number (10–15 digits, e.g. +91 96103 32259)";
  req("address", c.address, "Office address", 400);
  req("hours", c.hours, "Business hours", 80);
  (Object.keys(SOCIAL_HOSTS) as (keyof typeof SOCIAL_HOSTS)[]).forEach((k) => {
    const v = c.socials[k].trim();
    if (!v) return;
    const { label, hosts } = SOCIAL_HOSTS[k];
    let ok = /^https:\/\/\S+$/.test(v);
    if (ok) {
      try {
        const host = new URL(v).hostname.replace(/^www\./, "");
        ok = hosts.some((h) => host.endsWith(h));
      } catch {
        ok = false;
      }
    }
    if (!ok) e[`socials.${k}`] = `${label} URL must be an https:// link to ${hosts[0]}`;
  });
  return e;
}

const trimAll = (c: CompanyDetails): CompanyDetails => ({
  name: c.name.trim(),
  tagline: c.tagline.trim(),
  description: c.description.trim(),
  email: c.email.trim().toLowerCase(),
  phone: c.phone.trim(),
  address: c.address.trim(),
  hours: c.hours.trim(),
  socials: { facebook: c.socials.facebook.trim(), instagram: c.socials.instagram.trim(), linkedin: c.socials.linkedin.trim() },
});

function Field({
  label,
  value,
  onChange,
  error,
  hint,
  required,
  multiline,
  type = "text",
  icon,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  required?: boolean;
  multiline?: boolean;
  type?: string;
  icon?: React.ReactNode;
  placeholder?: string;
}) {
  const id = useId();
  const describedBy = [error ? `${id}-err` : "", hint ? `${id}-hint` : ""].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    value,
    placeholder,
    "aria-invalid": !!error,
    "aria-describedby": describedBy,
    className: `input${error ? " border-red-400" : ""}`,
  };
  return (
    <div>
      <label htmlFor={id} className="label flex items-center gap-2">
        {icon}
        <span>
          {label} {required && <span className="text-red-600">*</span>}
        </span>
      </label>
      {multiline ? (
        <textarea {...common} rows={3} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...common} type={type} onChange={(e) => onChange(e.target.value)} />
      )}
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function Section({ title, text, children }: { title: string; text?: string; children: React.ReactNode }) {
  return (
    <Panel className="p-5">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      {text && <p className="mt-0.5 text-sm text-slate-500">{text}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </Panel>
  );
}

export default function CompanySettingsPage() {
  const [c, setC] = useState<CompanyDetails | null>(null);
  const [saved, setSaved] = useState("");
  const [meta, setMeta] = useState<{ updatedAt: string | null; isDefault: boolean }>({ updatedAt: null, isDefault: true });
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [removeLogo, setRemoveLogo] = useState(false);
  const [logoError, setLogoError] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [loadError, setLoadError] = useState("");
  const [status, setStatus] = useState<"idle" | "saving">("idle");
  const [msg, setMsg] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoadError("");
    try {
      const r = await api<{ content: unknown; updatedAt: string | null; logoUrl: string | null }>("/admin/content/company");
      const merged = mergeCompany(r.content);
      setC(merged);
      setSaved(JSON.stringify(merged));
      setMeta({ updatedAt: r.updatedAt, isDefault: !r.content });
      setLogoUrl(r.logoUrl ?? null);
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : "Could not load the company details");
    }
  }, []);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data load
    load();
  }, [load]);

  // Preview URL of a newly chosen logo file, freed when it changes.
  useEffect(() => {
    if (!file) return;
    const u = URL.createObjectURL(file);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- derived from the chosen file
    setFileUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);

  const logoDirty = !!file || removeLogo;
  const dirty = (c !== null && JSON.stringify(c) !== saved) || logoDirty;
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  if (loadError) return <p className="rounded-lg bg-red-50 p-4 text-red-700">{loadError}</p>;
  if (!c) return <p className="p-4 text-slate-500" role="status">Loading company details…</p>;

  const set = (k: keyof Omit<CompanyDetails, "socials">, v: string) => {
    setC((p) => (p ? { ...p, [k]: v } : p));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const setSocial = (k: keyof CompanyDetails["socials"], v: string) => {
    setC((p) => (p ? { ...p, socials: { ...p.socials, [k]: v } } : p));
    setErrors((e) => ({ ...e, [`socials.${k}`]: undefined }));
  };

  function pickFile(f: File | undefined) {
    setLogoError("");
    if (!f) return;
    if (!LOGO_TYPES.includes(f.type)) return setLogoError("Please choose a PNG, JPG or WebP image.");
    if (f.size > LOGO_MAX) return setLogoError(`The image is ${Math.round(f.size / 1024)} KB; the maximum is 512 KB.`);
    setFile(f);
    setRemoveLogo(false);
  }

  function discard() {
    setC(JSON.parse(saved));
    setFile(null);
    setFileUrl(null);
    setRemoveLogo(false);
    setErrors({});
    setLogoError("");
    setMsg(null);
  }

  async function save() {
    if (!c || status === "saving") return;
    const body = trimAll(c);
    const errs = validate(body);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setMsg({ type: "error", text: `Please fix ${Object.keys(errs).length === 1 ? "the highlighted field" : `the ${Object.keys(errs).length} highlighted fields`}.` });
      document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    setStatus("saving");
    setMsg(null);
    let step = "details";
    try {
      const r = await api<{ updatedAt: string }>("/admin/content/company", { method: "PUT", body });
      setC(body);
      setSaved(JSON.stringify(body));
      setMeta({ updatedAt: r.updatedAt, isDefault: false });
      step = "logo";
      if (file) {
        const lr = await api<{ logoUrl: string | null }>("/admin/content/company/logo", { method: "PUT", body: file });
        setLogoUrl(lr.logoUrl);
      } else if (removeLogo && logoUrl) {
        await api("/admin/content/company/logo", { method: "DELETE" });
        setLogoUrl(null);
      }
      setFile(null);
      setFileUrl(null);
      setRemoveLogo(false);
      await refreshCompany();
      setMsg({ type: "ok", text: "Saved. The website footer now shows these details." });
    } catch (e) {
      if (step === "logo") await refreshCompany().catch(() => {});
      if (e instanceof ApiClientError) {
        const fe: Errors = {};
        e.errors?.forEach((x) => (fe[x.field as FieldKey] = x.message));
        setErrors(fe);
        setMsg({ type: "error", text: step === "logo" ? `The details were saved, but the logo could not be uploaded: ${e.message}` : e.message });
      } else setMsg({ type: "error", text: "Could not save. Please check your connection and try again." });
    } finally {
      setStatus("idle");
    }
  }

  const preview = removeLogo ? null : (fileUrl ?? logoUrl);

  return (
    <div className="space-y-4 pb-28">
      <Panel className="p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Company details</h1>
            <p className="text-sm text-slate-500">
              Shown in the website footer.{" "}
              {meta.isDefault ? "Showing the initial details (nothing saved yet)." : `Last saved ${fmtDate(meta.updatedAt ?? undefined)}.`}
            </p>
          </div>
          <Link href="/" target="_blank" className="btn btn-sm btn-outline shrink-0">
            View website <FaExternalLinkAlt aria-hidden />
          </Link>
        </div>
      </Panel>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
        className="space-y-4"
      >
        <Section title="1. Company information">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Company name" value={c.name} onChange={(v) => set("name", v)} error={errors.name} required />
            <Field label="Company tagline" value={c.tagline} onChange={(v) => set("tagline", v)} error={errors.tagline} required multiline hint="Shown under the logo in the footer." />
          </div>
          <Field
            label="Company description"
            value={c.description}
            onChange={(v) => set("description", v)}
            error={errors.description}
            multiline
            hint="A short description of the company (up to 600 characters)."
          />
        </Section>

        <Section title="2. Contact information">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Contact email" type="email" value={c.email} onChange={(v) => set("email", v)} error={errors.email} required />
            <Field label="Contact phone number" type="tel" value={c.phone} onChange={(v) => set("phone", v)} error={errors.phone} required hint="Shown as typed, e.g. +91 96103 32259." />
          </div>
        </Section>

        <Section title="3. Office address & business hours">
          <Field label="Complete office address" value={c.address} onChange={(v) => set("address", v)} error={errors.address} multiline required />
          <Field label="Business hours" value={c.hours} onChange={(v) => set("hours", v)} error={errors.hours} required hint="e.g. Open · Closes 7:00 PM" />
        </Section>

        <Section title="4. Social media links" text="Leave a link empty to hide that icon in the footer. Links open in a new tab.">
          <Field
            label="Facebook URL"
            type="url"
            icon={<FaFacebookF className="text-[#1877F2]" aria-hidden />}
            value={c.socials.facebook}
            onChange={(v) => setSocial("facebook", v)}
            error={errors["socials.facebook"]}
            placeholder="https://www.facebook.com/…"
          />
          <Field
            label="Instagram URL"
            type="url"
            icon={<FaInstagram className="text-[#D6249F]" aria-hidden />}
            value={c.socials.instagram}
            onChange={(v) => setSocial("instagram", v)}
            error={errors["socials.instagram"]}
            placeholder="https://www.instagram.com/…"
          />
          <Field
            label="LinkedIn URL"
            type="url"
            icon={<FaLinkedinIn className="text-[#0A66C2]" aria-hidden />}
            value={c.socials.linkedin}
            onChange={(v) => setSocial("linkedin", v)}
            error={errors["socials.linkedin"]}
            placeholder="https://www.linkedin.com/…"
          />
        </Section>

        <Section title="5. Company logo" text="PNG, JPG or WebP, up to 512 KB. Without an uploaded logo the website uses its built-in logo.">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="grid h-24 w-44 shrink-0 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview} alt="Company logo preview" className="max-h-[80%] max-w-[85%] object-contain" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src="/images/logo.jpeg" alt="Built-in logo (in use)" className="max-h-[70%] max-w-[85%] object-contain opacity-80" />
              )}
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-slate-600">
                {file ? `New logo selected: ${file.name} (saved when you click Save changes)` : removeLogo ? "The uploaded logo will be removed when you save." : logoUrl ? "Uploaded logo in use." : "Built-in logo in use."}
              </p>
              <div className="flex flex-wrap gap-2">
                <input
                  ref={fileInput}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="sr-only"
                  id="company-logo"
                  onChange={(e) => {
                    pickFile(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
                <label htmlFor="company-logo" className="btn btn-sm btn-outline cursor-pointer">
                  {preview ? <FaUpload aria-hidden /> : <FaImage aria-hidden />} {preview ? "Replace logo" : "Upload logo"}
                </label>
                {(logoUrl || file) && !removeLogo && (
                  <button
                    type="button"
                    className="btn btn-sm text-red-600 hover:bg-red-50"
                    onClick={() => {
                      if (file) {
                        setFile(null);
                        setFileUrl(null);
                      } else setRemoveLogo(true);
                    }}
                  >
                    <FaTrash aria-hidden /> {file ? "Cancel new logo" : "Remove logo"}
                  </button>
                )}
              </div>
              {logoError && (
                <p className="text-xs font-medium text-red-600" role="alert">
                  {logoError}
                </p>
              )}
            </div>
          </div>
        </Section>

        {/* Sticky save bar */}
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:left-60">
          <div className="mx-auto flex max-w-5xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 text-sm" role="status" aria-live="polite">
              {msg ? (
                <p className={`font-medium ${msg.type === "ok" ? "text-emerald-700" : "text-red-700"}`}>{msg.text}</p>
              ) : (
                <p className="text-slate-500">{dirty ? "You have unsaved changes." : "All changes saved."}</p>
              )}
            </div>
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={discard} disabled={!dirty || status === "saving"} className="btn btn-sm btn-outline">
                Discard
              </button>
              <button type="submit" disabled={!dirty || status === "saving"} aria-busy={status === "saving"} className="btn btn-sm btn-primary">
                {status === "saving" ? "Saving…" : "Save changes"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
