"use client";

import { useState } from "react";
import { Edit3, Plus, Save, Trash2, X } from "lucide-react";
import type { CmsService } from "@/lib/cms-types";
import { ImageFieldWithPicker } from "./MediaPickerModal";

const EMPTY_SERVICE: Omit<CmsService, "id"> = {
  slug: "",
  short_label_en: "",
  short_label_bn: "",
  title_en: "",
  title_bn: "",
  description_en: "",
  description_bn: "",
  bullets_en: [],
  bullets_bn: [],
  hero_badge: "24/7 Service",
  hero_title: "",
  hero_lead: "",
  details_intro: "",
  equipment_list: [],
  fare_note: "",
  image_url: "/images/ac-ambulance.jpg",
  blob_class: "blob-a",
  sort_order: 10,
  published: true,
};

export function AdminServicesTab({
  services,
  onReload,
  notify,
}: {
  services: CmsService[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [editing, setEditing] = useState<Partial<CmsService> | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!editing?.title_en || !editing.slug) {
      notify("Please fill in English Title and URL Slug.");
      return;
    }
    setSaving(true);
    try {
      const isNew = !editing.id;
      const res = await fetch("/api/admin/resource/ambulance_services", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...EMPTY_SERVICE,
          ...editing,
          slug: editing.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
          hero_title: editing.hero_title || editing.title_en,
          hero_lead: editing.hero_lead || editing.description_en || "",
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        notify(data.error || "Could not save service.");
      } else {
        notify(isNew ? "New ambulance service added!" : "Ambulance service updated!");
        setEditing(null);
        await onReload();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(svc: CmsService) {
    if (!confirm(`Delete "${svc.title_en}" permanently?`)) return;
    const res = await fetch(`/api/admin/resource/ambulance_services?id=${svc.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      notify("Service deleted.");
      await onReload();
    }
  }

  if (editing) {
    return (
      <div className="rounded-lg border border-[#c3c4c7] bg-white p-6 shadow-xs">
        <div className="mb-5 flex items-center justify-between border-b border-[#dcdcde] pb-3">
          <h3 className="text-lg font-bold text-[#1d2327]">
            {editing.id ? `Edit: ${editing.title_en}` : "Add New Ambulance Service"}
          </h3>
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="inline-flex items-center gap-1 rounded border border-[#c3c4c7] px-3 py-1.5 text-xs font-semibold text-[#50575e] hover:bg-[#f6f7f7]"
          >
            <X className="h-3.5 w-3.5" /> Cancel
          </button>
        </div>

        <div className="space-y-4">
          <ImageFieldWithPicker
            label="Ambulance Photo"
            value={editing.image_url || ""}
            onChange={(url) => setEditing({ ...editing, image_url: url })}
          />

          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#50575e]">URL Slug *</label>
              <input
                type="text"
                value={editing.slug || ""}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                placeholder="icu-ambulance-service-dhaka"
                className="h-10 w-full rounded border border-[#8c8f94] px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#50575e]">Sort Order</label>
              <input
                type="number"
                value={editing.sort_order ?? 1}
                onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })}
                className="h-10 w-full rounded border border-[#8c8f94] px-3 text-sm"
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#1d2327]">
                <input
                  type="checkbox"
                  checked={editing.published ?? true}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                  className="h-4 w-4 accent-[#2271b1]"
                />
                <span>Published (visible on live site)</span>
              </label>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded border border-[#dcdcde] bg-[#f9f9fa] p-4">
              <div className="text-xs font-bold uppercase text-[#2271b1]">English</div>
              <input
                placeholder="Title (e.g. ICU Ambulance)"
                value={editing.title_en || ""}
                onChange={(e) => setEditing({ ...editing, title_en: e.target.value })}
                className="h-10 w-full rounded border border-[#8c8f94] bg-white px-3 text-sm"
              />
              <input
                placeholder="Short Label (e.g. ICU)"
                value={editing.short_label_en || ""}
                onChange={(e) => setEditing({ ...editing, short_label_en: e.target.value })}
                className="h-10 w-full rounded border border-[#8c8f94] bg-white px-3 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Card description (English)"
                value={editing.description_en || ""}
                onChange={(e) => setEditing({ ...editing, description_en: e.target.value })}
                className="w-full rounded border border-[#8c8f94] bg-white p-2.5 text-sm"
              />
              <textarea
                rows={4}
                placeholder="Bullet points (one per line)"
                value={(editing.bullets_en || []).join("\n")}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    bullets_en: e.target.value.split("\n").map((x) => x.trim()).filter(Boolean),
                  })
                }
                className="w-full rounded border border-[#8c8f94] bg-white p-2.5 text-sm"
              />
            </div>

            <div className="space-y-3 rounded border border-[#dcdcde] bg-[#f9f9fa] p-4">
              <div className="text-xs font-bold uppercase text-[#2271b1]">বাংলা</div>
              <input
                placeholder="শিরোনাম (যেমন: আইসিইউ অ্যাম্বুলেন্স)"
                value={editing.title_bn || ""}
                onChange={(e) => setEditing({ ...editing, title_bn: e.target.value })}
                className="h-10 w-full rounded border border-[#8c8f94] bg-white px-3 text-sm"
              />
              <input
                placeholder="শর্ট লেবেল"
                value={editing.short_label_bn || ""}
                onChange={(e) => setEditing({ ...editing, short_label_bn: e.target.value })}
                className="h-10 w-full rounded border border-[#8c8f94] bg-white px-3 text-sm"
              />
              <textarea
                rows={3}
                placeholder="বিবরণ (বাংলা)"
                value={editing.description_bn || ""}
                onChange={(e) => setEditing({ ...editing, description_bn: e.target.value })}
                className="w-full rounded border border-[#8c8f94] bg-white p-2.5 text-sm"
              />
              <textarea
                rows={4}
                placeholder="বুলেট পয়েন্ট (প্রতি লাইনে একটি)"
                value={(editing.bullets_bn || []).join("\n")}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    bullets_bn: e.target.value.split("\n").map((x) => x.trim()).filter(Boolean),
                  })
                }
                className="w-full rounded border border-[#8c8f94] bg-white p-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#50575e]">Equipment List (one per line)</label>
              <textarea
                rows={3}
                value={(editing.equipment_list || []).join("\n")}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    equipment_list: e.target.value.split("\n").map((x) => x.trim()).filter(Boolean),
                  })
                }
                className="w-full rounded border border-[#8c8f94] p-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#50575e]">Fare Policy Note</label>
              <textarea
                rows={3}
                value={editing.fare_note || ""}
                onChange={(e) => setEditing({ ...editing, fare_note: e.target.value })}
                className="w-full rounded border border-[#8c8f94] p-2.5 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded border border-[#c3c4c7] px-4 py-2 text-sm font-semibold text-[#50575e]"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className="inline-flex items-center gap-2 rounded bg-[#2271b1] px-5 py-2 text-sm font-semibold text-white hover:bg-[#135e96] disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? "Saving..." : "Save Service"}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#50575e]">
          Manage all ambulance services shown in the homepage, navbar &amp; footer.
        </p>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_SERVICE, sort_order: services.length + 1 })}
          className="inline-flex items-center gap-1.5 rounded bg-[#2271b1] px-4 py-2 text-sm font-semibold text-white hover:bg-[#135e96]"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Service</span>
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#c3c4c7] bg-white shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-[#c3c4c7] bg-[#f6f7f7] text-xs uppercase text-[#50575e]">
            <tr>
              <th className="px-4 py-3">Photo</th>
              <th className="px-4 py-3">Service Name (EN / BN)</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dcdcde]">
            {services.map((svc) => (
              <tr key={svc.id} className="hover:bg-[#f6f7f7]">
                <td className="px-4 py-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={svc.image_url}
                    alt={svc.title_en}
                    className="h-11 w-16 rounded object-cover"
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="font-semibold text-[#1d2327]">{svc.title_en}</div>
                  <div className="text-xs text-[#646970]">{svc.title_bn}</div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-[#50575e]">/{svc.slug}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      svc.published
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {svc.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditing(svc)}
                      className="inline-flex items-center gap-1 rounded border border-[#2271b1] px-2.5 py-1 text-xs font-semibold text-[#2271b1] hover:bg-[#2271b1] hover:text-white"
                    >
                      <Edit3 className="h-3 w-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(svc)}
                      className="inline-flex items-center gap-1 rounded border border-[#d63638]/40 px-2.5 py-1 text-xs font-semibold text-[#d63638] hover:bg-[#fcf0f1]"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
