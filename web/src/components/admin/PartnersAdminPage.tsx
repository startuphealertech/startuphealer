"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { FaArrowDown, FaArrowUp, FaEdit, FaExternalLinkAlt, FaImage, FaPlus, FaTimes, FaTrash } from "react-icons/fa";
import { api, ApiClientError } from "@/lib/api";
import { Panel, SearchBox, fmtDate } from "@/components/admin/ui";
import type { PublicPartner } from "@/lib/partners";
import { partnerInitials } from "@/lib/partnerInitials";
import { refreshPartners } from "@/app/admin/partners/actions";

type Partner = PublicPartner & { updatedAt: string };

// Keep in sync with LOGO_TYPES / LOGO_MAX_BYTES in api/src/models/Partner.js.
const LOGO_TYPES = ["image/png", "image/jpeg", "image/webp"];
const LOGO_MAX_BYTES = 512 * 1024;

type Draft = { name: string; description: string; websiteUrl: string; order: string; isActive: boolean };
type Editing = { partner: Partner | null }; // null = new partner

function LogoThumb({ p, size = 48 }: { p: Pick<Partner, "name" | "logoUrl">; size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-mist"
      style={{ width: size, height: size }}
    >
      {p.logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.logoUrl} alt="" className="max-h-[80%] max-w-[80%] object-contain" />
      ) : (
        <span className="text-sm font-bold text-brand-600">{partnerInitials(p.name) || "?"}</span>
      )}
    </span>
  );
}

// Admin → Partners: the "Our Partners" cards on the Home page (MongoDB `partners`, api/src/routes/admin.js).
export default function PartnersAdminPage() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Partner[] | null>(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<Editing | null>(null);
  const onSearch = useCallback((v: string) => setQ(v), []);

  const [reloadKey, setReloadKey] = useState(0);
  const load = useCallback(() => setReloadKey((k) => k + 1), []);

  // (Re)load the list when the search changes or after a change was saved.
  useEffect(() => {
    let alive = true;
    api<{ items: Partner[]; total: number }>(`/admin/partners${q ? `?q=${encodeURIComponent(q)}` : ""}`)
      .then((data) => {
        if (!alive) return;
        setItems(data.items);
        setTotal(data.total);
        setError("");
      })
      .catch((e) => alive && setError(e instanceof Error ? e.message : "Could not load partners."))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [q, reloadKey]);

  /** Run a change, then reload the list and refresh the Home page's cached partner list. */
  async function run(action: () => Promise<unknown>, okText: string) {
    setBusy(true);
    setNotice(null);
    try {
      await action();
      await refreshPartners();
      setNotice({ ok: true, text: okText });
      load();
      return true;
    } catch (e) {
      setNotice({ ok: false, text: e instanceof Error ? e.message : "Something went wrong." });
      return false;
    } finally {
      setBusy(false);
    }
  }

  const toggleActive = (p: Partner) =>
    run(() => api(`/admin/partners/${p.id}`, { method: "PATCH", body: { isActive: !p.isActive } }), `${p.name} is now ${p.isActive ? "hidden from" : "shown on"} the website.`);

  const remove = (p: Partner) => {
    if (!window.confirm(`Delete "${p.name}"?\n\nIt will be removed from the website. This cannot be undone.`)) return;
    run(() => api(`/admin/partners/${p.id}`, { method: "DELETE" }), `${p.name} was deleted.`);
  };

  const move = (i: number, dir: -1 | 1) => {
    if (!items) return;
    const next = [...items];
    [next[i], next[i + dir]] = [next[i + dir], next[i]];
    setItems(next); // instant feedback
    run(() => api("/admin/partners/order", { method: "PUT", body: { ids: next.map((p) => p.id) } }), "Display order saved.");
  };

  const searching = q !== "";

  return (
    <div className="space-y-4">
      <Panel className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">Manage partners</h1>
          <p className="text-sm text-slate-500">
            Active partners appear in &ldquo;Our Partners&rdquo; on the Home page, in this order. {total} partner{total === 1 ? "" : "s"} in total.
          </p>
        </div>
        <button type="button" className="btn btn-primary btn-sm shrink-0" onClick={() => setEditing({ partner: null })} disabled={busy}>
          <FaPlus /> Add partner
        </button>
      </Panel>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBox onChange={onSearch} placeholder="Search partners by name..." />
        <p className="text-sm" role="status" aria-live="polite">
          {notice && <span className={notice.ok ? "text-emerald-700" : "text-red-600"}>{notice.text}</span>}
        </p>
      </div>

      <Panel>
        {loading && !items ? (
          <p className="p-6 text-center text-slate-500">Loading partners...</p>
        ) : error ? (
          <p className="p-6 text-center text-red-600">
            {error}{" "}
            <button type="button" className="underline" onClick={load}>
              Try again
            </button>
          </p>
        ) : !items?.length ? (
          <p className="p-6 text-center text-slate-500">{searching ? "No partners match your search." : "No partners yet. Add the first one."}</p>
        ) : (
          <ul className="divide-y divide-slate-200">
            {items.map((p, i) => (
              <li key={p.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="w-8 text-center text-sm font-semibold text-slate-400" title="Display order">
                    {p.order}
                  </span>
                  <LogoThumb p={p} />
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 font-semibold text-slate-900">
                      {p.name}
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.isActive ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"}`}
                      >
                        {p.isActive ? "Active" : "Inactive"}
                      </span>
                      {!p.logoUrl && <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">No logo</span>}
                    </p>
                    <p className="truncate text-sm text-slate-500">{p.description || "No description"}</p>
                    <p className="flex flex-wrap gap-x-3 text-xs text-slate-400">
                      {p.websiteUrl && (
                        <a href={p.websiteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-brand-600 hover:underline">
                          {p.websiteUrl.replace(/^https?:\/\//, "")} <FaExternalLinkAlt className="text-[10px]" />
                        </a>
                      )}
                      <span>Updated {fmtDate(p.updatedAt)}</span>
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex">
                    <button
                      type="button"
                      onClick={() => move(i, -1)}
                      disabled={busy || searching || i === 0}
                      className="rounded-l-lg border px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                      aria-label={`Move ${p.name} up`}
                      title={searching ? "Clear the search to reorder" : "Move up"}
                    >
                      <FaArrowUp />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(i, 1)}
                      disabled={busy || searching || i === items.length - 1}
                      className="-ml-px rounded-r-lg border px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                      aria-label={`Move ${p.name} down`}
                      title={searching ? "Clear the search to reorder" : "Move down"}
                    >
                      <FaArrowDown />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleActive(p)}
                    disabled={busy}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${p.isActive ? "text-slate-700 hover:bg-slate-50" : "text-emerald-700 hover:bg-emerald-50"}`}
                  >
                    {p.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button type="button" onClick={() => setEditing({ partner: p })} disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-slate-50">
                    <FaEdit /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(p)}
                    disabled={busy}
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    <FaTrash /> Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
      {searching && !!items?.length && <p className="text-xs text-slate-500">Clear the search to change the display order.</p>}

      {editing && (
        <PartnerForm
          partner={editing.partner}
          nextOrder={Math.max(0, ...(items ?? []).map((p) => p.order)) + 1}
          onClose={() => setEditing(null)}
          onSaved={async (text, ok = true) => {
            setEditing(null);
            await refreshPartners();
            setNotice({ ok, text });
            load();
          }}
        />
      )}
    </div>
  );
}

function PartnerForm({
  partner,
  nextOrder,
  onClose,
  onSaved,
}: {
  partner: Partner | null;
  nextOrder: number;
  onClose: () => void;
  onSaved: (text: string, ok?: boolean) => void;
}) {
  const uid = useId();
  const [d, setD] = useState<Draft>({
    name: partner?.name ?? "",
    description: partner?.description ?? "",
    websiteUrl: partner?.websiteUrl ?? "",
    order: String(partner?.order ?? nextOrder),
    isActive: partner?.isActive ?? true,
  });
  const [file, setFile] = useState<File | null>(null);
  const [removeLogo, setRemoveLogo] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const firstRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    firstRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !saving && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, saving]);

  // Preview of a newly chosen file (object URL, freed when it changes or the form closes), else the current logo.
  const fileUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);
  useEffect(() => () => void (fileUrl && URL.revokeObjectURL(fileUrl)), [fileUrl]);
  const preview = fileUrl ?? partner?.logoUrl ?? null;

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((x) => ({ ...x, [k]: v }));

  function pickFile(f: File | undefined) {
    setError("");
    if (!f) return;
    if (!LOGO_TYPES.includes(f.type)) {
      setError("Logo must be a PNG, JPG or WebP image (SVG is not accepted).");
      return;
    }
    if (f.size > LOGO_MAX_BYTES) {
      setError(`Logo is too large (${Math.round(f.size / 1024)} KB). The maximum is 512 KB.`);
      return;
    }
    setFile(f);
    setRemoveLogo(false);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setFieldErrors({});
    const fe: Record<string, string> = {};
    if (!d.name.trim()) fe.name = "Partner name is required.";
    const url = d.websiteUrl.trim();
    if (url && !/^https?:\/\/\S+$/.test(url)) fe.websiteUrl = "Website must start with https:// (or http://).";
    const order = Number(d.order);
    if (!Number.isInteger(order) || order < 0 || order > 9999) fe.order = "Display order must be a whole number from 0 to 9999.";
    if (Object.keys(fe).length) {
      setFieldErrors(fe);
      setError("Please fix the highlighted fields.");
      return;
    }
    const body = { name: d.name.trim(), description: d.description.trim(), websiteUrl: url, order, isActive: d.isActive };

    setSaving(true);
    let saved: Partner | null = partner;
    try {
      if (partner) {
        saved = (await api<{ partner: Partner }>(`/admin/partners/${partner.id}`, { method: "PATCH", body })).partner;
      } else {
        saved = (await api<{ partner: Partner }>("/admin/partners", { method: "POST", body })).partner;
      }
      if (file) await api(`/admin/partners/${saved.id}/logo`, { method: "PUT", body: file });
      else if (removeLogo && partner?.logoUrl) await api(`/admin/partners/${saved.id}/logo`, { method: "DELETE" });
      onSaved(partner ? `${body.name} was updated.` : `${body.name} was added.`);
    } catch (err) {
      if (err instanceof ApiClientError && err.errors?.length) {
        setFieldErrors(Object.fromEntries(err.errors.map((x) => [x.field, x.message])));
      }
      const msg = err instanceof Error ? err.message : "Saving failed.";
      // A new partner already exists when only its logo upload failed: close and say so in the list.
      if (!partner && saved) onSaved(`${body.name} was added, but the logo could not be uploaded (${msg}). Open Edit to try again.`, false);
      else setError(msg);
    } finally {
      setSaving(false);
    }
  }

  const fid = (k: string) => `${uid}-${k}`;
  const errText = (k: string) =>
    fieldErrors[k] ? (
      <p id={`${fid(k)}-err`} className="mt-1 text-xs text-red-600">
        {fieldErrors[k]}
      </p>
    ) : null;
  const errProps = (k: string) => (fieldErrors[k] ? { "aria-invalid": true, "aria-describedby": `${fid(k)}-err` } : {});

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4 sm:items-center" onMouseDown={(e) => e.target === e.currentTarget && !saving && onClose()}>
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby={fid("title")}
        onSubmit={onSubmit}
        noValidate
        className="w-full max-w-xl rounded-2xl bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 id={fid("title")} className="text-lg font-semibold text-slate-900">
            {partner ? `Edit ${partner.name}` : "Add partner"}
          </h2>
          <button type="button" onClick={onClose} disabled={saving} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100" aria-label="Close">
            <FaTimes />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5">
          <div>
            <label htmlFor={fid("name")} className="label">
              Partner name <span className="text-red-500">*</span>
            </label>
            <input ref={firstRef} id={fid("name")} className="input" value={d.name} maxLength={120} onChange={(e) => set("name", e.target.value)} {...errProps("name")} />
            {errText("name")}
          </div>

          <div>
            <span className="label">Logo</span>
            <div className="flex items-center gap-4">
              <span className="grid h-20 w-32 shrink-0 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-mist">
                {preview && !removeLogo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={preview} alt="Logo preview" className="max-h-[80%] max-w-[85%] object-contain" />
                ) : (
                  <span className="flex flex-col items-center gap-1 text-xs text-slate-400">
                    <FaImage className="text-lg" /> No logo
                  </span>
                )}
              </span>
              <div className="space-y-2 text-sm">
                <div className="flex flex-wrap gap-2">
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => fileRef.current?.click()}>
                    {preview && !removeLogo ? "Replace logo" : "Upload logo"}
                  </button>
                  {preview && !removeLogo && (
                    <button
                      type="button"
                      className="btn btn-sm text-red-600 hover:bg-red-50"
                      onClick={() => {
                        setFile(null);
                        setRemoveLogo(true);
                        if (fileRef.current) fileRef.current.value = "";
                      }}
                    >
                      Remove
                    </button>
                  )}
                </div>
                <p className="text-xs text-slate-500">PNG, JPG or WebP, up to 512 KB. A transparent PNG with some padding looks best.</p>
                {file && <p className="truncate text-xs text-slate-600">Selected: {file.name}</p>}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept={LOGO_TYPES.join(",")}
                className="sr-only"
                tabIndex={-1}
                aria-label="Logo file"
                onChange={(e) => pickFile(e.target.files?.[0])}
              />
            </div>
          </div>

          <div>
            <label htmlFor={fid("description")} className="label">
              Short description <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <textarea
              id={fid("description")}
              className="input"
              rows={3}
              maxLength={300}
              value={d.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="One or two lines about the partner"
              {...errProps("description")}
            />
            <p className="mt-1 text-right text-xs text-slate-400">{d.description.length}/300</p>
            {errText("description")}
          </div>

          <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
            <div>
              <label htmlFor={fid("websiteUrl")} className="label">
                Website <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <input
                id={fid("websiteUrl")}
                className="input"
                type="url"
                inputMode="url"
                maxLength={300}
                placeholder="https://"
                value={d.websiteUrl}
                onChange={(e) => set("websiteUrl", e.target.value)}
                {...errProps("websiteUrl")}
              />
              {errText("websiteUrl")}
            </div>
            <div>
              <label htmlFor={fid("order")} className="label">
                Display order
              </label>
              <input
                id={fid("order")}
                className="input"
                type="number"
                min={0}
                max={9999}
                step={1}
                value={d.order}
                onChange={(e) => set("order", e.target.value)}
                {...errProps("order")}
              />
              {errText("order")}
            </div>
          </div>

          <label className="flex items-center gap-3 text-sm text-slate-700">
            <input type="checkbox" className="h-4 w-4 accent-emerald-600" checked={d.isActive} onChange={(e) => set("isActive", e.target.checked)} />
            Active — show this partner on the website
          </label>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-2 border-t px-6 py-4">
          <button type="button" className="btn btn-outline btn-sm" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary btn-sm" disabled={saving} aria-busy={saving}>
            {saving ? "Saving..." : partner ? "Save changes" : "Add partner"}
          </button>
        </div>
      </form>
    </div>
  );
}
