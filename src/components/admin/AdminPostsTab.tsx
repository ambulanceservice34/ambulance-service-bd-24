"use client";

import { useMemo, useState } from "react";
import { Edit3, ExternalLink, Plus, Save, Search, Trash2, X } from "lucide-react";
import type { CmsBlogPost } from "@/lib/cms-types";

const EMPTY_POST: Omit<CmsBlogPost, "id"> = {
  slug: "",
  title: "",
  lang: "en",
  category: "Guide",
  read_time: "3 min read",
  excerpt: "",
  sections: [{ heading: "", body: "" }],
  published: true,
};

export function AdminPostsTab({
  posts,
  onReload,
  notify,
}: {
  posts: CmsBlogPost[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [editing, setEditing] = useState<Partial<CmsBlogPost> | null>(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const categories = useMemo(
    () => Array.from(new Set(posts.map((p) => p.category))).sort(),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [posts, search, categoryFilter]);

  async function handleSave() {
    if (!editing?.title || !editing.slug) {
      notify("Please fill in Post Title and Slug.");
      return;
    }
    setSaving(true);
    try {
      const isNew = !editing.id;
      const res = await fetch("/api/admin/resource/blog_posts", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...EMPTY_POST,
          ...editing,
          slug: editing.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
          sections: (editing.sections || []).filter((s) => s.heading || s.body),
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        notify(data.error || "Failed to save post.");
      } else {
        notify(isNew ? "Blog post published!" : "Blog post updated!");
        setEditing(null);
        await onReload();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(post: CmsBlogPost) {
    if (!confirm(`Delete post "${post.title}"?`)) return;
    const res = await fetch(`/api/admin/resource/blog_posts?id=${post.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      notify("Post deleted.");
      await onReload();
    }
  }

  if (editing) {
    const secs = editing.sections || [];
    return (
      <div className="rounded-lg border border-[#c3c4c7] bg-white p-6 shadow-xs">
        <div className="mb-5 flex items-center justify-between border-b border-[#dcdcde] pb-3">
          <h3 className="text-lg font-bold text-[#1d2327]">
            {editing.id ? "Edit Post" : "Add New Post"}
          </h3>
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="inline-flex items-center gap-1 rounded border border-[#c3c4c7] px-3 py-1.5 text-xs font-semibold text-[#50575e]"
          >
            <X className="h-3.5 w-3.5" /> Cancel
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#50575e]">Post Title *</label>
            <input
              type="text"
              value={editing.title || ""}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              className="h-11 w-full rounded border border-[#8c8f94] px-3 text-base font-medium"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#50575e]">Slug *</label>
              <input
                type="text"
                value={editing.slug || ""}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                placeholder="dhaka-ambulance-guide"
                className="h-10 w-full rounded border border-[#8c8f94] px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#50575e]">Language</label>
              <select
                value={editing.lang || "en"}
                onChange={(e) => setEditing({ ...editing, lang: e.target.value as "en" | "bn" })}
                className="h-10 w-full rounded border border-[#8c8f94] bg-white px-3 text-sm"
              >
                <option value="en">English</option>
                <option value="bn">বাংলা</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#50575e]">Category</label>
              <input
                type="text"
                value={editing.category || ""}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="h-10 w-full rounded border border-[#8c8f94] px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#50575e]">Read Time</label>
              <input
                type="text"
                value={editing.read_time || ""}
                onChange={(e) => setEditing({ ...editing, read_time: e.target.value })}
                className="h-10 w-full rounded border border-[#8c8f94] px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#50575e]">Excerpt / Summary</label>
            <textarea
              rows={2}
              value={editing.excerpt || ""}
              onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              className="w-full rounded border border-[#8c8f94] p-2.5 text-sm"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase text-[#2271b1]">Article Sections</label>
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    ...editing,
                    sections: [...secs, { heading: "", body: "" }],
                  })
                }
                className="rounded border border-[#2271b1] px-2.5 py-1 text-xs font-semibold text-[#2271b1]"
              >
                + Add Paragraph Block
              </button>
            </div>
            {secs.map((sec, idx) => (
              <div key={idx} className="space-y-2 rounded border border-[#dcdcde] bg-[#f9f9fa] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <input
                    placeholder="Section heading"
                    value={sec.heading}
                    onChange={(e) => {
                      const next = [...secs];
                      next[idx] = { ...sec, heading: e.target.value };
                      setEditing({ ...editing, sections: next });
                    }}
                    className="h-9 flex-1 rounded border border-[#8c8f94] bg-white px-3 text-sm font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        sections: secs.filter((_, i) => i !== idx),
                      })
                    }
                    className="rounded p-1.5 text-[#d63638] hover:bg-[#fcf0f1]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={3}
                  placeholder="Section body content..."
                  value={sec.body}
                  onChange={(e) => {
                    const next = [...secs];
                    next[idx] = { ...sec, body: e.target.value };
                    setEditing({ ...editing, sections: next });
                  }}
                  className="w-full rounded border border-[#8c8f94] bg-white p-2.5 text-sm"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#1d2327]">
              <input
                type="checkbox"
                checked={editing.published ?? true}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                className="h-4 w-4 accent-[#2271b1]"
              />
              <span>Published</span>
            </label>

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className="inline-flex items-center gap-2 rounded bg-[#2271b1] px-5 py-2 text-sm font-semibold text-white hover:bg-[#135e96] disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? "Saving..." : "Publish Post"}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#50575e]">
          Showing <strong className="text-[#1d2327]">{filteredPosts.length}</strong> of{" "}
          <strong className="text-[#1d2327]">{posts.length}</strong> blog posts (
          {posts.filter((p) => p.published).length} published).
        </p>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_POST })}
          className="inline-flex items-center gap-1.5 rounded bg-[#2271b1] px-4 py-2 text-sm font-semibold text-white hover:bg-[#135e96]"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Post</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#8c8f94]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, slug, district or area..."
            className="h-9 w-full rounded border border-[#8c8f94] bg-white pl-9 pr-3 text-xs"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="h-9 rounded border border-[#8c8f94] bg-white px-3 text-xs font-medium text-[#1d2327]"
        >
          <option value="all">All Categories ({posts.length})</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat} ({posts.filter((p) => p.category === cat).length})
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#c3c4c7] bg-white shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-[#c3c4c7] bg-[#f6f7f7] text-xs uppercase text-[#50575e]">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Language</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dcdcde]">
            {filteredPosts.map((post) => (
              <tr key={post.id} className="hover:bg-[#f6f7f7]">
                <td className="px-4 py-3">
                  <div className="font-semibold text-[#1d2327]">{post.title}</div>
                  <div className="font-mono text-xs text-[#646970]">/blog/{post.slug}</div>
                </td>
                <td className="px-4 py-3 text-xs font-semibold uppercase">{post.lang}</td>
                <td className="px-4 py-3 text-xs text-[#50575e]">{post.category}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      post.published
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {post.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex gap-2">
                    <a
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View live post"
                      className="inline-flex items-center gap-1 rounded border border-[#c3c4c7] px-2 py-1 text-xs font-medium text-[#50575e] hover:bg-[#f0f0f1]"
                    >
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setEditing(post)}
                      className="inline-flex items-center gap-1 rounded border border-[#2271b1] px-2.5 py-1 text-xs font-semibold text-[#2271b1] hover:bg-[#2271b1] hover:text-white"
                    >
                      <Edit3 className="h-3 w-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(post)}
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
