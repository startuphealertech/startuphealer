"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useState } from "react";
import { FaArrowDown, FaArrowUp, FaExternalLinkAlt, FaPlus, FaTrash, FaUndo } from "react-icons/fa";
import { api, ApiClientError } from "@/lib/api";
import { Panel, fmtDate } from "@/components/admin/ui";
import { JOURNEY_LINKS, defaultHomeContent, mergeHomeContent, serviceCategories, type HomeContent } from "@/data/home";
import { refreshHomeContent } from "./actions";

// Admin → Homepage: edit the Home page text, numbers, images, team and partners.
// Saved to the API (MongoDB `sitecontents`, key "home"); the website falls back to src/data/home.ts when nothing is saved.
// Links, icons and the consultation form's dropdown options are fixed in code so edits cannot break navigation or forms.

type Path = (string | number)[];

function setIn<T>(obj: T, path: Path, value: unknown): T {
  if (!path.length) return value as T;
  const [k, ...rest] = path;
  const copy = (Array.isArray(obj) ? [...obj] : { ...(obj as object) }) as Record<string | number, unknown>;
  copy[k] = setIn(copy[k], rest, value);
  return copy as T;
}

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

/* ---------- small field components ---------- */
function Field({
  label,
  value,
  onChange,
  multiline,
  hint,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  hint?: string;
  required?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="label">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      {multiline ? (
        <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} rows={3} className="input" />
      ) : (
        <input id={id} value={value} onChange={(e) => onChange(e.target.value)} className="input" />
      )}
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

function NumberField({ label, value, onChange, step = 1 }: { label: string; value: number; onChange: (v: number) => void; step?: number }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <input id={id} type="number" step={step} min={0} value={Number.isFinite(value) ? value : 0} onChange={(e) => onChange(Number(e.target.value))} className="input" />
    </div>
  );
}

const IMG_HINT = "Upload the file to web/public/images/… and enter its path (e.g. /images/team/lalit.jpg), or paste an https:// image URL.";

function ImageField({ label, value, onChange, required }: { label: string; value: string; onChange: (v: string) => void; required?: boolean }) {
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-start">
      <Field label={label} value={value} onChange={onChange} hint={IMG_HINT} required={required} />
      {value && (value.startsWith("/") || value.startsWith("https://")) ? (
        // eslint-disable-next-line @next/next/no-img-element -- admin preview of an arbitrary URL
        <img src={value} alt="" className="h-20 w-28 rounded-lg border object-cover sm:mt-6" />
      ) : null}
    </div>
  );
}

function Section({ title, children, open }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group rounded-2xl border border-slate-200 bg-white shadow-sm">
      <summary className="cursor-pointer select-none list-none px-5 py-4 font-semibold text-slate-800 marker:hidden">
        <span className="mr-2 inline-block transition group-open:rotate-90">›</span>
        {title}
      </summary>
      <div className="space-y-4 border-t border-slate-100 p-5">{children}</div>
    </details>
  );
}

function ItemBox({ title, children, onUp, onDown, onRemove }: { title: string; children: React.ReactNode; onUp?: () => void; onDown?: () => void; onRemove?: () => void }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-700">{title}</p>
        <div className="flex gap-1">
          {onUp && (
            <button type="button" onClick={onUp} className="rounded-lg p-2 text-slate-500 hover:bg-white" aria-label={`Move ${title} up`}>
              <FaArrowUp />
            </button>
          )}
          {onDown && (
            <button type="button" onClick={onDown} className="rounded-lg p-2 text-slate-500 hover:bg-white" aria-label={`Move ${title} down`}>
              <FaArrowDown />
            </button>
          )}
          {onRemove && (
            <button type="button" onClick={onRemove} className="rounded-lg p-2 text-red-500 hover:bg-white" aria-label={`Remove ${title}`}>
              <FaTrash />
            </button>
          )}
        </div>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

const move = <T,>(arr: T[], i: number, d: number) => {
  const j = i + d;
  if (j < 0 || j >= arr.length) return arr;
  const a = [...arr];
  [a[i], a[j]] = [a[j], a[i]];
  return a;
};

/* ---------- page ---------- */
export default function HomeContentPage() {
  const [c, setC] = useState<HomeContent | null>(null);
  const [saved, setSaved] = useState<string>("");
  const [meta, setMeta] = useState<{ updatedAt: string | null; isDefault: boolean }>({ updatedAt: null, isDefault: true });
  const [loadError, setLoadError] = useState("");
  const [status, setStatus] = useState<"idle" | "saving">("idle");
  const [msg, setMsg] = useState<{ type: "ok" | "error"; text: string; details?: string[] } | null>(null);

  const load = useCallback(async () => {
    setLoadError("");
    try {
      const r = await api<{ content: unknown; updatedAt: string | null }>("/admin/content/home");
      const merged = mergeHomeContent(r.content);
      setC(merged);
      setSaved(JSON.stringify(merged));
      setMeta({ updatedAt: r.updatedAt, isDefault: !r.content });
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : "Could not load the homepage content");
    }
  }, []);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data load
    load();
  }, [load]);

  const dirty = c !== null && JSON.stringify(c) !== saved;
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  if (loadError) return <p className="rounded-lg bg-red-50 p-4 text-red-700">{loadError}</p>;
  if (!c) return <p className="p-4 text-slate-500">Loading homepage content…</p>;

  const set = (path: Path, v: unknown) => setC((prev) => (prev ? setIn(prev, path, v) : prev));

  async function save() {
    if (!c || status === "saving") return;
    setStatus("saving");
    setMsg(null);
    try {
      // Tidy skills typed as "a, b, " before sending.
      const body: HomeContent = {
        ...c,
        team: { ...c.team, members: c.team.members.map((m) => ({ ...m, skills: m.skills.map((x) => x.trim()).filter(Boolean) })) },
      };
      const r = await api<{ content: HomeContent; updatedAt: string }>("/admin/content/home", { method: "PUT", body });
      setC(body);
      await refreshHomeContent();
      setSaved(JSON.stringify(body));
      setMeta({ updatedAt: r.updatedAt, isDefault: false });
      setMsg({ type: "ok", text: "Saved. The homepage now shows these changes." });
    } catch (e) {
      if (e instanceof ApiClientError) {
        setMsg({ type: "error", text: e.message, details: e.errors?.map((x) => `${x.field}: ${x.message}`) });
      } else setMsg({ type: "error", text: "Could not save. Please try again." });
    } finally {
      setStatus("idle");
    }
  }

  async function resetDefaults() {
    if (!confirm("Discard all saved homepage edits and go back to the original content?")) return;
    setStatus("saving");
    setMsg(null);
    try {
      await api("/admin/content/home", { method: "DELETE" });
      await refreshHomeContent();
      const d = clone(defaultHomeContent);
      setC(d);
      setSaved(JSON.stringify(d));
      setMeta({ updatedAt: null, isDefault: true });
      setMsg({ type: "ok", text: "Reset to the original content." });
    } catch (e) {
      setMsg({ type: "error", text: e instanceof Error ? e.message : "Could not reset." });
    } finally {
      setStatus("idle");
    }
  }

  const { hero, numbers, journey, services, digitalMarketing, why, team, partners } = c;

  return (
    <div className="space-y-4 pb-28">
      <Panel className="p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Homepage content</h1>
            <p className="text-sm text-slate-500">
              {meta.isDefault ? "Showing the original content (nothing saved yet)." : `Last saved ${fmtDate(meta.updatedAt ?? undefined)}.`} Page links, icons
              and the consultation form&apos;s options are fixed.
            </p>
          </div>
          <Link href="/" target="_blank" className="btn btn-sm btn-outline shrink-0">
            View homepage <FaExternalLinkAlt aria-hidden />
          </Link>
        </div>
      </Panel>

      <Section title="1. Main banner (hero)" open>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Heading" value={hero.heading} onChange={(v) => set(["hero", "heading"], v)} required />
          <Field label="Heading – highlighted words (green)" value={hero.headingHighlight} onChange={(v) => set(["hero", "headingHighlight"], v)} />
        </div>
        <Field label="Sub-heading" value={hero.subheading} onChange={(v) => set(["hero", "subheading"], v)} required />
        <Field label="Text" value={hero.description} onChange={(v) => set(["hero", "description"], v)} multiline required />
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Button 1 (opens consultation form)" value={hero.primaryCta} onChange={(v) => set(["hero", "primaryCta"], v)} required />
          <Field label="Button 2 (scrolls to services)" value={hero.secondaryCta} onChange={(v) => set(["hero", "secondaryCta"], v)} required />
          <Field label="Handwritten line" value={hero.handwritten} onChange={(v) => set(["hero", "handwritten"], v)} />
        </div>
        <ImageField label="Photo" value={hero.imageSrc} onChange={(v) => set(["hero", "imageSrc"], v)} required />
        <Field label="Photo description (for screen readers)" value={hero.imageAlt} onChange={(v) => set(["hero", "imageAlt"], v)} required />
      </Section>

      <Section title="2. Numbers bar">
        <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Numbers are shown exactly as entered. Please make sure they are accurate before saving.</p>
        {numbers.map((n, i) => (
          <ItemBox
            key={i}
            title={`Statistic ${i + 1}`}
            onUp={i > 0 ? () => set(["numbers"], move(numbers, i, -1)) : undefined}
            onDown={i < numbers.length - 1 ? () => set(["numbers"], move(numbers, i, 1)) : undefined}
            onRemove={numbers.length > 1 ? () => set(["numbers"], numbers.filter((_, j) => j !== i)) : undefined}
          >
            <div className="grid gap-3 sm:grid-cols-4">
              <NumberField label="Number" value={n.value} step={n.decimals ? 0.1 : 1} onChange={(v) => set(["numbers", i, "value"], v)} />
              <Field label="After the number" value={n.suffix} onChange={(v) => set(["numbers", i, "suffix"], v)} hint='e.g. "+", "%", "/5"' />
              <NumberField label="Decimal places" value={n.decimals} onChange={(v) => set(["numbers", i, "decimals"], Math.max(0, Math.min(2, Math.round(v))))} />
              <Field label="Label" value={n.label} onChange={(v) => set(["numbers", i, "label"], v)} required />
            </div>
          </ItemBox>
        ))}
        {numbers.length < 8 && (
          <button type="button" className="btn btn-sm btn-outline" onClick={() => set(["numbers"], [...numbers, { value: 0, suffix: "+", decimals: 0, label: "" }])}>
            <FaPlus /> Add statistic
          </button>
        )}
      </Section>

      <Section title="3. Your business journey">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Small title" value={journey.eyebrow} onChange={(v) => set(["journey", "eyebrow"], v)} required />
          <Field label="Heading" value={journey.heading} onChange={(v) => set(["journey", "heading"], v)} required />
        </div>
        <Field label="Text" value={journey.description} onChange={(v) => set(["journey", "description"], v)} />
        <div className="grid gap-3 md:grid-cols-2">
          {journey.cards.map((card, i) => (
            <ItemBox key={i} title={`Card ${i + 1} → links to ${serviceCategories.find((s) => s.slug === JOURNEY_LINKS[i].category)?.title}`}>
              <Field label="Title" value={card.title} onChange={(v) => set(["journey", "cards", i, "title"], v)} required />
              <Field label="Text" value={card.desc} onChange={(v) => set(["journey", "cards", i, "desc"], v)} required />
            </ItemBox>
          ))}
        </div>
      </Section>

      <Section title="4. Our services">
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Small title" value={services.eyebrow} onChange={(v) => set(["services", "eyebrow"], v)} required />
          <Field label="Heading" value={services.heading} onChange={(v) => set(["services", "heading"], v)} required />
          <Field label="Card link text" value={services.linkLabel} onChange={(v) => set(["services", "linkLabel"], v)} required />
        </div>
        <Field label="Text" value={services.description} onChange={(v) => set(["services", "description"], v)} />
        <div className="grid gap-3 md:grid-cols-2">
          {services.cards.map((card, i) => (
            <ItemBox key={i} title={serviceCategories[i].title}>
              {card.items.map((item, j) => (
                <Field key={j} label={`Service ${j + 1} name`} value={item} onChange={(v) => set(["services", "cards", i, "items", j], v)} required />
              ))}
            </ItemBox>
          ))}
        </div>
      </Section>

      <Section title="4A. Digital marketing services">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Small title" value={digitalMarketing.eyebrow} onChange={(v) => set(["digitalMarketing", "eyebrow"], v)} />
          <Field label="Heading" value={digitalMarketing.heading} onChange={(v) => set(["digitalMarketing", "heading"], v)} required />
        </div>
        <Field label="Text" value={digitalMarketing.description} onChange={(v) => set(["digitalMarketing", "description"], v)} />
        <div className="grid gap-3 md:grid-cols-2">
          {digitalMarketing.items.map((d, i) => (
            <ItemBox key={i} title={`Service ${i + 1}`}>
              <Field label="Name" value={d.title} onChange={(v) => set(["digitalMarketing", "items", i, "title"], v)} required />
              <Field label="Short description" value={d.desc} onChange={(v) => set(["digitalMarketing", "items", i, "desc"], v)} multiline />
            </ItemBox>
          ))}
        </div>
      </Section>

      <Section title="5. Why StartupHealer">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Small title" value={why.eyebrow} onChange={(v) => set(["why", "eyebrow"], v)} required />
          <Field label="Heading" value={why.heading} onChange={(v) => set(["why", "heading"], v)} required />
        </div>
        <Field label="Sub-heading" value={why.subheading} onChange={(v) => set(["why", "subheading"], v)} />
        <Field label="Text" value={why.description} onChange={(v) => set(["why", "description"], v)} multiline />
        <ImageField label="Photo" value={why.imageSrc} onChange={(v) => set(["why", "imageSrc"], v)} required />
        <Field label="Photo description (for screen readers)" value={why.imageAlt} onChange={(v) => set(["why", "imageAlt"], v)} required />
        <div className="grid gap-3 md:grid-cols-2">
          {why.cards.map((card, i) => (
            <ItemBox key={i} title={`Box ${i + 1}`}>
              <Field label="Title" value={card.title} onChange={(v) => set(["why", "cards", i, "title"], v)} required />
              <Field label="Text" value={card.desc} onChange={(v) => set(["why", "cards", i, "desc"], v)} multiline required />
            </ItemBox>
          ))}
        </div>
      </Section>

      <Section title="6. Our team">
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Small title" value={team.eyebrow} onChange={(v) => set(["team", "eyebrow"], v)} required />
          <Field label="Heading" value={team.heading} onChange={(v) => set(["team", "heading"], v)} required />
          <Field label="Button (opens consultation form)" value={team.cta} onChange={(v) => set(["team", "cta"], v)} required />
        </div>
        <Field label="Text" value={team.description} onChange={(v) => set(["team", "description"], v)} multiline />
        {team.members.map((m, i) => (
          <ItemBox
            key={i}
            title={m.name || `Member ${i + 1}`}
            onUp={i > 0 ? () => set(["team", "members"], move(team.members, i, -1)) : undefined}
            onDown={i < team.members.length - 1 ? () => set(["team", "members"], move(team.members, i, 1)) : undefined}
            onRemove={team.members.length > 1 ? () => confirm(`Remove ${m.name || "this member"}?`) && set(["team", "members"], team.members.filter((_, j) => j !== i)) : undefined}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Name" value={m.name} onChange={(v) => set(["team", "members", i, "name"], v)} required />
              <Field label="Role" value={m.role} onChange={(v) => set(["team", "members", i, "role"], v)} required />
            </div>
            <Field label="About" value={m.about} onChange={(v) => set(["team", "members", i, "about"], v)} multiline required />
            <Field
              label="Skills (comma separated)"
              value={m.skills.join(", ")}
              onChange={(v) => set(["team", "members", i, "skills"], v.split(",").map((s) => s.trimStart()).filter((s, k, a) => s || k === a.length - 1))}
            />
            <ImageField label="Photo (leave empty to show initials)" value={m.photo} onChange={(v) => set(["team", "members", i, "photo"], v)} />
            <Field label="LinkedIn URL (optional)" value={m.linkedin} onChange={(v) => set(["team", "members", i, "linkedin"], v)} />
          </ItemBox>
        ))}
        {team.members.length < 12 && (
          <button
            type="button"
            className="btn btn-sm btn-outline"
            onClick={() => set(["team", "members"], [...team.members, { name: "", role: "", about: "", skills: [], photo: "", linkedin: "" }])}
          >
            <FaPlus /> Add team member
          </button>
        )}
      </Section>

      <Section title="7. Our partners">
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Small title" value={partners.eyebrow} onChange={(v) => set(["partners", "eyebrow"], v)} required />
          <Field label="Heading" value={partners.heading} onChange={(v) => set(["partners", "heading"], v)} required />
          <Field label="Button (opens partner enquiry form)" value={partners.cta} onChange={(v) => set(["partners", "cta"], v)} required />
        </div>
        <Field label="Text" value={partners.description} onChange={(v) => set(["partners", "description"], v)} />
        {partners.items.map((p, i) => (
          <ItemBox
            key={i}
            title={p.name || `Partner ${i + 1}`}
            onUp={i > 0 ? () => set(["partners", "items"], move(partners.items, i, -1)) : undefined}
            onDown={i < partners.items.length - 1 ? () => set(["partners", "items"], move(partners.items, i, 1)) : undefined}
            onRemove={() => confirm(`Remove ${p.name || "this partner"}?`) && set(["partners", "items"], partners.items.filter((_, j) => j !== i))}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Partner name" value={p.name} onChange={(v) => set(["partners", "items", i, "name"], v)} required />
              <Field label="Website (optional, opens in a new tab)" value={p.url} onChange={(v) => set(["partners", "items", i, "url"], v)} />
            </div>
            <Field label="Short description (optional)" value={p.desc} onChange={(v) => set(["partners", "items", i, "desc"], v)} />
            <ImageField label="Logo (optional)" value={p.logo} onChange={(v) => set(["partners", "items", i, "logo"], v)} />
          </ItemBox>
        ))}
        {partners.items.length < 12 && (
          <button type="button" className="btn btn-sm btn-outline" onClick={() => set(["partners", "items"], [...partners.items, { name: "", logo: "", desc: "", url: "" }])}>
            <FaPlus /> Add partner
          </button>
        )}
      </Section>

      {/* Sticky save bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:left-60">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 text-sm" role="status" aria-live="polite">
            {msg ? (
              <div className={msg.type === "ok" ? "text-emerald-700" : "text-red-700"}>
                <p className="font-medium">{msg.text}</p>
                {msg.details && msg.details.length > 1 && <p className="truncate text-xs">{msg.details.slice(0, 3).join(" · ")}</p>}
              </div>
            ) : (
              <p className="text-slate-500">{dirty ? "You have unsaved changes." : "All changes saved."}</p>
            )}
          </div>
          <div className="flex shrink-0 gap-2">
            {!meta.isDefault && (
              <button type="button" onClick={resetDefaults} disabled={status === "saving"} className="btn btn-sm text-slate-600 hover:bg-slate-100">
                <FaUndo /> Reset to original
              </button>
            )}
            <button type="button" onClick={() => setC(JSON.parse(saved))} disabled={!dirty || status === "saving"} className="btn btn-sm btn-outline">
              Discard
            </button>
            <button type="button" onClick={save} disabled={!dirty || status === "saving"} className="btn btn-sm btn-primary">
              {status === "saving" ? "Saving…" : "Save changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
