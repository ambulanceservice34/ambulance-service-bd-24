"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import type { CmsSettings } from "@/lib/cms-types";
import { ImageFieldWithPicker } from "./MediaPickerModal";

export function AdminSectionsTab({
  settings,
  onSave,
  saving,
}: {
  settings: CmsSettings;
  onSave: (next: CmsSettings) => Promise<void>;
  saving: boolean;
}) {
  const [form, setForm] = useState<CmsSettings>(settings);
  const [subTab, setSubTab] = useState<"hero" | "fare" | "freezer" | "cta">("hero");

  const s = form.sections;

  function patchSection<K extends keyof CmsSettings["sections"]>(
    key: K,
    patch: Partial<CmsSettings["sections"][K]>
  ) {
    setForm((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [key]: { ...prev.sections[key], ...patch },
      },
    }));
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["hero", "Hero Section"],
              ["fare", "Fare Transparency Banner"],
              ["freezer", "Bangla Freezer Spotlight"],
              ["cta", "Final CTA & Nurse Photo"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                subTab === id
                  ? "bg-[#2271b1] text-white"
                  : "border border-[#c3c4c7] bg-white text-[#1d2327] hover:bg-[#f6f7f7]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={() => void onSave(form)}
          className="inline-flex items-center gap-2 rounded bg-[#2271b1] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#135e96] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Publishing..." : "Publish Section Changes"}</span>
        </button>
      </div>

      <div className="rounded-lg border border-[#c3c4c7] bg-white p-6 shadow-xs">
        {subTab === "hero" && (
          <div className="space-y-5">
            <h3 className="border-b border-[#dcdcde] pb-2 text-base font-bold text-[#1d2327]">
              Homepage Hero Section (English &amp; বাংলা)
            </h3>
            <ImageFieldWithPicker
              label="Hero Background Photo"
              value={s.hero.bg_image}
              onChange={(url) => patchSection("hero", { bg_image: url })}
            />
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3 rounded border border-[#dcdcde] bg-[#f9f9fa] p-4">
                <div className="text-xs font-bold uppercase text-[#2271b1]">English Version</div>
                <Input label="Headline Line 1" value={s.hero.line1_en} onChange={(v) => patchSection("hero", { line1_en: v })} />
                <Input label="Headline Line 2 Prefix" value={s.hero.line2_en} onChange={(v) => patchSection("hero", { line2_en: v })} />
                <Input label="Blue Highlight Word" value={s.hero.highlight_en} onChange={(v) => patchSection("hero", { highlight_en: v })} />
                <Input label="Bold Lead Sentence" value={s.hero.lead_bold_en} onChange={(v) => patchSection("hero", { lead_bold_en: v })} />
                <Textarea label="Lead Paragraph" value={s.hero.lead_rest_en} onChange={(v) => patchSection("hero", { lead_rest_en: v })} />
                <Input label="Italic Note under Buttons" value={s.hero.note_en} onChange={(v) => patchSection("hero", { note_en: v })} />
              </div>

              <div className="space-y-3 rounded border border-[#dcdcde] bg-[#f9f9fa] p-4">
                <div className="text-xs font-bold uppercase text-[#2271b1]">বাংলা ভার্সন</div>
                <Input label="হেডলাইন লাইন ১" value={s.hero.line1_bn} onChange={(v) => patchSection("hero", { line1_bn: v })} />
                <Input label="হেডলাইন লাইন ২" value={s.hero.line2_bn} onChange={(v) => patchSection("hero", { line2_bn: v })} />
                <Input label="হাইলাইট শব্দ" value={s.hero.highlight_bn} onChange={(v) => patchSection("hero", { highlight_bn: v })} />
                <Input label="বোল্ড সাবটাইটেল" value={s.hero.lead_bold_bn} onChange={(v) => patchSection("hero", { lead_bold_bn: v })} />
                <Textarea label="বিস্তারিত বিবরণ" value={s.hero.lead_rest_bn} onChange={(v) => patchSection("hero", { lead_rest_bn: v })} />
                <Input label="বাটনের নিচের নোট" value={s.hero.note_bn} onChange={(v) => patchSection("hero", { note_bn: v })} />
              </div>
            </div>
          </div>
        )}

        {subTab === "fare" && (
          <div className="space-y-5">
            <h3 className="border-b border-[#dcdcde] pb-2 text-base font-bold text-[#1d2327]">
              Dark Fare Transparency Banner
            </h3>
            <ImageFieldWithPicker
              label="Hotline Ambulance Van Photo"
              value={s.fare.image_url}
              onChange={(url) => patchSection("fare", { image_url: url })}
            />
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3 rounded border border-[#dcdcde] bg-[#f9f9fa] p-4">
                <div className="text-xs font-bold uppercase text-[#2271b1]">English</div>
                <Input label="Title Line 1" value={s.fare.title1_en} onChange={(v) => patchSection("fare", { title1_en: v })} />
                <Input label="Title Line 2 (Italic)" value={s.fare.title2_en} onChange={(v) => patchSection("fare", { title2_en: v })} />
                <Textarea label="Body Text" value={s.fare.body_en} onChange={(v) => patchSection("fare", { body_en: v })} />
                <Textarea
                  label="Checkmark Bullets (one per line)"
                  value={s.fare.bullets_en.join("\n")}
                  onChange={(v) => patchSection("fare", { bullets_en: v.split("\n").map((x) => x.trim()).filter(Boolean) })}
                />
              </div>
              <div className="space-y-3 rounded border border-[#dcdcde] bg-[#f9f9fa] p-4">
                <div className="text-xs font-bold uppercase text-[#2271b1]">বাংলা</div>
                <Input label="টাইটেল লাইন ১" value={s.fare.title1_bn} onChange={(v) => patchSection("fare", { title1_bn: v })} />
                <Input label="টাইটেল লাইন ২" value={s.fare.title2_bn} onChange={(v) => patchSection("fare", { title2_bn: v })} />
                <Textarea label="বিস্তারিত" value={s.fare.body_bn} onChange={(v) => patchSection("fare", { body_bn: v })} />
                <Textarea
                  label="বুলেট পয়েন্ট (প্রতি লাইনে একটি)"
                  value={s.fare.bullets_bn.join("\n")}
                  onChange={(v) => patchSection("fare", { bullets_bn: v.split("\n").map((x) => x.trim()).filter(Boolean) })}
                />
              </div>
            </div>
          </div>
        )}

        {subTab === "freezer" && (
          <div className="space-y-5">
            <h3 className="border-b border-[#dcdcde] pb-2 text-base font-bold text-[#1d2327]">
              Bangla Freezer Van Spotlight Card
            </h3>
            <ImageFieldWithPicker
              label="Freezer Van Photo"
              value={s.freezer_spotlight.image_url}
              onChange={(url) => patchSection("freezer_spotlight", { image_url: url })}
            />
            <Input
              label="Bangla Heading"
              value={s.freezer_spotlight.heading_bn}
              onChange={(v) => patchSection("freezer_spotlight", { heading_bn: v })}
            />
            <Textarea
              label="Bangla Description"
              value={s.freezer_spotlight.body_bn}
              onChange={(v) => patchSection("freezer_spotlight", { body_bn: v })}
            />
            <Textarea
              label="English Translation Subtitle"
              value={s.freezer_spotlight.body_en}
              onChange={(v) => patchSection("freezer_spotlight", { body_en: v })}
            />
          </div>
        )}

        {subTab === "cta" && (
          <div className="space-y-5">
            <h3 className="border-b border-[#dcdcde] pb-2 text-base font-bold text-[#1d2327]">
              Final CTA Banner &amp; Nurse Photo
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              <ImageFieldWithPicker
                label="Bangladeshi Nurse / Dispatch Photo"
                value={s.final_cta.nurse_image}
                onChange={(url) => patchSection("final_cta", { nurse_image: url })}
              />
              <ImageFieldWithPicker
                label="CTA Emergency Light Photo"
                value={s.final_cta.light_image}
                onChange={(url) => patchSection("final_cta", { light_image: url })}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3 rounded border border-[#dcdcde] bg-[#f9f9fa] p-4">
                <div className="text-xs font-bold uppercase text-[#2271b1]">English</div>
                <Input label="CTA Title Part 1" value={s.final_cta.title1_en} onChange={(v) => patchSection("final_cta", { title1_en: v })} />
                <Input label="CTA Highlight Word" value={s.final_cta.title2_en} onChange={(v) => patchSection("final_cta", { title2_en: v })} />
                <Textarea label="CTA Body" value={s.final_cta.body_en} onChange={(v) => patchSection("final_cta", { body_en: v })} />
              </div>
              <div className="space-y-3 rounded border border-[#dcdcde] bg-[#f9f9fa] p-4">
                <div className="text-xs font-bold uppercase text-[#2271b1]">বাংলা</div>
                <Input label="টাইটেল অংশ ১" value={s.final_cta.title1_bn} onChange={(v) => patchSection("final_cta", { title1_bn: v })} />
                <Input label="হাইলাইট শব্দ" value={s.final_cta.title2_bn} onChange={(v) => patchSection("final_cta", { title2_bn: v })} />
                <Textarea label="বিস্তারিত" value={s.final_cta.body_bn} onChange={(v) => patchSection("final_cta", { body_bn: v })} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold text-[#50575e]">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded border border-[#8c8f94] bg-white px-3 text-sm text-[#1d2327] outline-none focus:border-[#2271b1]"
      />
    </div>
  );
}

function Textarea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold text-[#50575e]">{label}</label>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border border-[#8c8f94] bg-white p-2.5 text-sm text-[#1d2327] outline-none focus:border-[#2271b1]"
      />
    </div>
  );
}
