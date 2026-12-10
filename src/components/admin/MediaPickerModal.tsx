"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Image as ImageIcon, Trash2, Upload, X } from "lucide-react";

export interface MediaItem {
  name: string;
  url: string;
  source: "supabase" | "local";
}

export function MediaLibraryPanel({
  onSelect,
  selectable = false,
}: {
  onSelect?: (url: string) => void;
  selectable?: boolean;
}) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [copiedUrl, setCopiedUrl] = useState("");

  async function loadMedia() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/media");
      const data = (await res.json()) as { items?: MediaItem[] };
      setItems(data.items || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadMedia();
  }, []);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = (await res.json()) as { ok?: boolean; item?: MediaItem; error?: string };
      if (!res.ok || !data.item) {
        setError(data.error || "Upload failed");
      } else {
        setItems((prev) => [data.item!, ...prev]);
        if (selectable && onSelect) {
          onSelect(data.item.url);
        }
      }
    } catch {
      setError("Network error while uploading.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleDelete(item: MediaItem) {
    if (item.source !== "supabase") return;
    if (!confirm(`Delete "${item.name}" from Supabase Storage?`)) return;
    const res = await fetch(`/api/admin/media?name=${encodeURIComponent(item.name)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.url !== item.url));
    }
  }

  function handleCopy(url: string) {
    void navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(""), 1800);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed border-[#8c8f94] bg-white p-5">
        <div>
          <h3 className="text-base font-semibold text-[#1d2327]">
            Upload New Image (Supabase Storage)
          </h3>
          <p className="text-xs text-[#646970]">
            JPG, PNG, WebP or SVG · Max 5 MB · Immediately live on your website
          </p>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#2271b1] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#135e96]">
          <Upload className="h-4 w-4" />
          <span>{uploading ? "Uploading..." : "Select Image"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {error && (
        <div className="rounded border-l-4 border-[#d63638] bg-[#fcf0f1] px-4 py-2.5 text-sm text-[#1d2327]">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-12 text-center text-sm text-[#646970]">
          Loading media library...
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.url}
              className="group overflow-hidden rounded-lg border border-[#c3c4c7] bg-white shadow-xs transition hover:border-[#2271b1]"
            >
              <div className="relative aspect-[4/3] w-full bg-[#f0f0f1]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.url}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-2 top-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-white">
                  {item.source === "supabase" ? "Uploaded" : "Built-in"}
                </span>
              </div>
              <div className="p-2.5">
                <p className="truncate text-xs font-medium text-[#1d2327]" title={item.name}>
                  {item.name}
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  {selectable && onSelect ? (
                    <button
                      type="button"
                      onClick={() => onSelect(item.url)}
                      className="flex-1 rounded bg-[#2271b1] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#135e96]"
                    >
                      Use Image
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.url)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded border border-[#c3c4c7] bg-[#f6f7f7] px-2 py-1.5 text-xs font-medium text-[#1d2327] hover:bg-[#eaeaea]"
                    >
                      {copiedUrl === item.url ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>
                  )}
                  {item.source === "supabase" && (
                    <button
                      type="button"
                      onClick={() => void handleDelete(item)}
                      title="Delete uploaded file"
                      className="rounded border border-[#d63638]/30 p-1.5 text-[#d63638] hover:bg-[#fcf0f1]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ImageFieldWithPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#50575e]">
        {label}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="h-14 w-20 shrink-0 overflow-hidden rounded border border-[#c3c4c7] bg-[#f0f0f1]">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt={label} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-[#8c8f94]">
              <ImageIcon className="h-5 w-5" />
            </div>
          )}
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 flex-1 rounded border border-[#8c8f94] bg-white px-3 text-sm text-[#1d2327] outline-none focus:border-[#2271b1]"
          placeholder="/images/... or https://..."
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded border border-[#2271b1] bg-[#f0f6fc] px-3.5 text-xs font-semibold text-[#2271b1] hover:bg-[#2271b1] hover:text-white"
        >
          <ImageIcon className="h-3.5 w-3.5" />
          <span>Choose / Upload</span>
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-[#f0f0f1] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#c3c4c7] bg-white px-5 py-3.5">
              <h3 className="text-base font-bold text-[#1d2327]">
                Select or Upload Image
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded p-1 text-[#50575e] hover:bg-[#f0f0f1]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-y-auto p-5">
              <MediaLibraryPanel
                selectable
                onSelect={(url) => {
                  onChange(url);
                  setOpen(false);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
