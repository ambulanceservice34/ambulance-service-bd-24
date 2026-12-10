"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Ambulance,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Menu,
  PhoneCall,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  Shield,
  Star,
  Trash2,
  X,
} from "lucide-react";
import {
  DEFAULT_CMS_SECTIONS,
  DEFAULT_CMS_SETTINGS,
  type CmsBlogPost,
  type CmsFaq,
  type CmsHospital,
  type CmsService,
  type CmsSettings,
} from "@/lib/cms-types";
import { AdminLogin } from "./AdminLogin";
import { AdminSectionsTab } from "./AdminSectionsTab";
import { AdminServicesTab } from "./AdminServicesTab";
import { AdminPostsTab } from "./AdminPostsTab";
import { MediaLibraryPanel } from "./MediaPickerModal";

interface AdminUser {
  id: string;
  username: string;
  display_name: string;
}

interface CallbackRow {
  id: string;
  name: string;
  phone: string;
  pickup_location?: string | null;
  note?: string | null;
  source?: string | null;
  status: string;
  created_at: string;
}

interface AdminReviewRow {
  id: string;
  author_name: string;
  area: string;
  service_used: string;
  rating: number;
  body: string;
  published: boolean;
  created_at?: string;
}

type TabId =
  | "dashboard"
  | "callbacks"
  | "sections"
  | "services"
  | "posts"
  | "faqs"
  | "hospitals"
  | "reviews"
  | "media"
  | "settings"
  | "account";

function normalizeSettings(raw: Partial<CmsSettings> | null): CmsSettings {
  if (!raw) return DEFAULT_CMS_SETTINGS;
  const rawSections = raw.sections;
  return {
    ...DEFAULT_CMS_SETTINGS,
    ...raw,
    sections: {
      hero: { ...DEFAULT_CMS_SECTIONS.hero, ...(rawSections?.hero || {}) },
      fare: { ...DEFAULT_CMS_SECTIONS.fare, ...(rawSections?.fare || {}) },
      freezer_spotlight: {
        ...DEFAULT_CMS_SECTIONS.freezer_spotlight,
        ...(rawSections?.freezer_spotlight || {}),
      },
      final_cta: {
        ...DEFAULT_CMS_SECTIONS.final_cta,
        ...(rawSections?.final_cta || {}),
      },
    },
  };
}

export function AdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [toast, setToast] = useState<string>("");

  const [settings, setSettings] = useState<CmsSettings>(DEFAULT_CMS_SETTINGS);
  const [services, setServices] = useState<CmsService[]>([]);
  const [posts, setPosts] = useState<CmsBlogPost[]>([]);
  const [faqs, setFaqs] = useState<CmsFaq[]>([]);
  const [hospitals, setHospitals] = useState<CmsHospital[]>([]);
  const [reviews, setReviews] = useState<AdminReviewRow[]>([]);
  const [callbacks, setCallbacks] = useState<CallbackRow[]>([]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? "" : curr));
    }, 3600);
  }, []);

  const loadOverview = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.status === 401) {
        setUser(null);
        return;
      }
      if (!res.ok) return;
      const data = (await res.json()) as {
        settings: Partial<CmsSettings> | null;
        services: CmsService[];
        faqs: CmsFaq[];
        hospitals: CmsHospital[];
        blog_posts: CmsBlogPost[];
        reviews: AdminReviewRow[];
        callbacks: CallbackRow[];
      };
      setSettings(normalizeSettings(data.settings));
      setServices(data.services || []);
      setFaqs(data.faqs || []);
      setHospitals(data.hospitals || []);
      setPosts(data.blog_posts || []);
      setReviews(data.reviews || []);
      setCallbacks(data.callbacks || []);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = (await res.json()) as {
          authenticated?: boolean;
          user?: AdminUser | null;
        };
        if (data.authenticated && data.user) {
          setUser(data.user);
          await loadOverview();
        }
      } finally {
        setAuthChecked(true);
      }
    }
    void checkAuth();
  }, [loadOverview]);

  async function handleSaveSettings(next: CmsSettings) {
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        notify(data.error || "Could not save settings.");
        return;
      }
      setSettings(next);
      notify("Changes published to live website!");
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setUser(null);
  }

  async function updateCallbackStatus(id: string, status: string) {
    const res = await fetch("/api/admin/resource/callback_requests", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setCallbacks((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status } : c))
      );
      notify(`Request marked as "${status}".`);
    }
  }

  async function deleteCallback(id: string) {
    if (!confirm("Delete this booking/callback request permanently?")) return;
    const res = await fetch(`/api/admin/resource/callback_requests?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setCallbacks((prev) => prev.filter((c) => c.id !== id));
      notify("Callback request deleted.");
    }
  }

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f0f0f1] text-sm font-medium text-[#50575e]">
        Loading Admin Dashboard...
      </div>
    );
  }

  if (!user) {
    return (
      <AdminLogin
        onSuccess={(u) => {
          setUser(u);
          void loadOverview();
        }}
      />
    );
  }

  const newCallbacksCount = callbacks.filter((c) => c.status === "new").length;

  const navItems: {
    id: TabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    {
      id: "callbacks",
      label: "Bookings & Calls",
      icon: Inbox,
      badge: newCallbacksCount,
    },
    { id: "sections", label: "Homepage Builder", icon: LayoutTemplate },
    { id: "services", label: "Ambulances", icon: Ambulance },
    { id: "posts", label: "Blog Posts", icon: FileText },
    { id: "faqs", label: "FAQs", icon: HelpCircle },
    { id: "hospitals", label: "Hospitals", icon: Building2 },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "media", label: "Media Library", icon: ImageIcon },
    { id: "settings", label: "Site Settings & SEO", icon: Settings },
    { id: "account", label: "Users & Security", icon: Shield },
  ];

  const currentTabTitle =
    navItems.find((n) => n.id === activeTab)?.label || "Dashboard";

  return (
    <div className="min-h-screen bg-[#f0f0f1] font-sans text-[#1d2327]">
      {/* WordPress Top Admin Bar */}
      <header className="sticky top-0 z-40 flex h-12 items-center justify-between bg-[#1d2327] px-3 text-xs text-[#f0f0f1] shadow-sm sm:px-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle admin menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded hover:bg-[#2c3338] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("dashboard")}
            className="flex items-center gap-2 font-semibold text-white hover:text-[#72aee6]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded bg-[#2271b1] text-[11px] font-bold">
              24
            </span>
            <span className="hidden sm:inline">{settings.brand_name_en}</span>
          </button>

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-[#c3c4c7] hover:bg-[#2c3338] hover:text-[#72aee6]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Visit Site</span>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => void loadOverview()}
            disabled={loadingData}
            title="Refresh data from Supabase"
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-[#c3c4c7] hover:bg-[#2c3338] hover:text-white disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <span className="hidden text-[#c3c4c7] md:inline">
            Howdy, <strong className="text-white">{user.display_name}</strong>
          </span>

          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center gap-1 rounded bg-[#2c3338] px-2.5 py-1.5 font-medium text-[#f0f0f1] hover:bg-[#d63638]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-48px)]">
        {/* Mobile backdrop */}
        {mobileMenuOpen && (
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 top-12 z-30 bg-black/50 lg:hidden"
          />
        )}

        {/* WordPress Left Sidebar */}
        <aside
          className={`fixed bottom-0 left-0 top-12 z-30 w-56 shrink-0 overflow-y-auto bg-[#1d2327] py-3 text-[#f0f0f1] transition-transform lg:static lg:translate-x-0 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <nav className="space-y-0.5 px-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded px-3 py-2.5 text-left text-[13px] font-medium transition ${
                    active
                      ? "bg-[#2271b1] text-white"
                      : "text-[#f0f0f1]/85 hover:bg-[#2c3338] hover:text-[#72aee6]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.badge === "number" && item.badge > 0 && (
                    <span className="rounded-full bg-[#d63638] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-6 border-t border-white/10 px-4 pt-4 text-[11px] text-[#a7aaad]">
            <div className="font-semibold text-white/80">Hotline Active</div>
            <div className="mt-0.5 font-mono text-[#72aee6]">
              {settings.phone_display}
            </div>
            <div className="mt-1 truncate">{settings.short_address_en}</div>
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl space-y-6">
            {/* Page Heading + Toast */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-[#1d2327]">
                  {currentTabTitle}
                </h1>
                <p className="text-xs text-[#646970]">
                  All changes sync instantly with Supabase &amp; your live website.
                </p>
              </div>
              {toast && (
                <div className="inline-flex items-center gap-2 rounded border-l-4 border-emerald-600 bg-white px-4 py-2 text-sm font-medium text-[#1d2327] shadow-sm">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>{toast}</span>
                </div>
              )}
            </div>

            {activeTab === "dashboard" && (
              <DashboardOverview
                callbacks={callbacks}
                servicesCount={services.length}
                postsCount={posts.length}
                faqsCount={faqs.length}
                reviewsCount={reviews.length}
                settings={settings}
                onNavigate={setActiveTab}
                onUpdateStatus={updateCallbackStatus}
              />
            )}

            {activeTab === "callbacks" && (
              <CallbacksTab
                callbacks={callbacks}
                onUpdateStatus={updateCallbackStatus}
                onDelete={deleteCallback}
              />
            )}

            {activeTab === "sections" && (
              <AdminSectionsTab
                key={JSON.stringify(settings.sections)}
                settings={settings}
                onSave={handleSaveSettings}
                saving={savingSettings}
              />
            )}

            {activeTab === "services" && (
              <AdminServicesTab
                services={services}
                onReload={loadOverview}
                notify={notify}
              />
            )}

            {activeTab === "posts" && (
              <AdminPostsTab
                posts={posts}
                onReload={loadOverview}
                notify={notify}
              />
            )}

            {activeTab === "faqs" && (
              <FaqsTab faqs={faqs} onReload={loadOverview} notify={notify} />
            )}

            {activeTab === "hospitals" && (
              <HospitalsTab
                hospitals={hospitals}
                onReload={loadOverview}
                notify={notify}
              />
            )}

            {activeTab === "reviews" && (
              <ReviewsTab
                reviews={reviews}
                onReload={loadOverview}
                notify={notify}
              />
            )}

            {activeTab === "media" && <MediaLibraryPanel />}

            {activeTab === "settings" && (
              <GeneralSettingsTab
                key={settings.phone_display + settings.seo_title + settings.address_en}
                settings={settings}
                onSave={handleSaveSettings}
                saving={savingSettings}
              />
            )}

            {activeTab === "account" && (
              <AccountSecurityTab
                user={user}
                onUpdated={(nextUser) => {
                  setUser(nextUser);
                  notify("Admin account updated!");
                }}
                notify={notify}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ======================== 1. DASHBOARD OVERVIEW ======================== */
function DashboardOverview({
  callbacks,
  servicesCount,
  postsCount,
  faqsCount,
  reviewsCount,
  settings,
  onNavigate,
  onUpdateStatus,
}: {
  callbacks: CallbackRow[];
  servicesCount: number;
  postsCount: number;
  faqsCount: number;
  reviewsCount: number;
  settings: CmsSettings;
  onNavigate: (tab: TabId) => void;
  onUpdateStatus: (id: string, status: string) => Promise<void>;
}) {
  const newCount = callbacks.filter((c) => c.status === "new").length;
  const recent = callbacks.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="New Booking Calls"
          value={newCount}
          sub={`${callbacks.length} total requests`}
          accent="bg-[#d63638]"
          onClick={() => onNavigate("callbacks")}
        />
        <KpiCard
          title="Ambulance Services"
          value={servicesCount}
          sub="Active fleet categories"
          accent="bg-[#2271b1]"
          onClick={() => onNavigate("services")}
        />
        <KpiCard
          title="Blog & Guides"
          value={postsCount}
          sub={`${faqsCount} bilingual FAQs`}
          accent="bg-emerald-600"
          onClick={() => onNavigate("posts")}
        />
        <KpiCard
          title="Customer Reviews"
          value={reviewsCount}
          sub={`Hotline: ${settings.phone_display}`}
          accent="bg-amber-500"
          onClick={() => onNavigate("reviews")}
        />
      </div>

      {/* Two-Column WordPress Widgets */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Callback Requests */}
        <div className="rounded-lg border border-[#c3c4c7] bg-white shadow-xs lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[#dcdcde] px-5 py-3.5">
            <h2 className="text-sm font-bold text-[#1d2327]">
              Recent Callback &amp; Booking Requests
            </h2>
            <button
              type="button"
              onClick={() => onNavigate("callbacks")}
              className="text-xs font-semibold text-[#2271b1] hover:underline"
            >
              View All ({callbacks.length})
            </button>
          </div>
          {recent.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#646970]">
              No booking callback requests yet. When visitors submit the callback
              form on your site, they appear here in real time.
            </div>
          ) : (
            <div className="divide-y divide-[#dcdcde]">
              {recent.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm"
                >
                  <div>
                    <div className="font-semibold text-[#1d2327]">
                      {c.name}{" "}
                      <a
                        href={`tel:${c.phone}`}
                        className="ml-1.5 font-mono text-xs font-bold text-[#2271b1] hover:underline"
                      >
                        {c.phone}
                      </a>
                    </div>
                    <div className="text-xs text-[#646970]">
                      {c.pickup_location || "Location not specified"} ·{" "}
                      {new Date(c.created_at).toLocaleString()}
                    </div>
                  </div>
                  <select
                    value={c.status || "new"}
                    onChange={(e) => void onUpdateStatus(c.id, e.target.value)}
                    className="h-8 rounded border border-[#8c8f94] bg-white px-2 text-xs font-semibold"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="dispatched">Dispatched</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions Widget */}
        <div className="rounded-lg border border-[#c3c4c7] bg-white p-5 shadow-xs lg:col-span-4">
          <h2 className="border-b border-[#dcdcde] pb-3 text-sm font-bold text-[#1d2327]">
            Quick Edit Shortcuts
          </h2>
          <div className="mt-4 space-y-2.5">
            {(
              [
                ["settings", "Change Hotline Number / Address / SEO"],
                ["sections", "Edit Hero Banner, Nurse & Fare Photos"],
                ["services", "Add or Edit Ambulance Services"],
                ["posts", "Publish a New Blog Guide"],
                ["media", "Upload New Photos to Media Library"],
                ["account", "Change Admin Password"],
              ] as const
            ).map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => onNavigate(tab)}
                className="flex w-full items-center justify-between rounded border border-[#dcdcde] bg-[#f9f9fa] px-3.5 py-2.5 text-left text-xs font-semibold text-[#1d2327] transition hover:border-[#2271b1] hover:bg-[#f0f6fc] hover:text-[#2271b1]"
              >
                <span>{label}</span>
                <span>→</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({
  title,
  value,
  sub,
  accent,
  onClick,
}: {
  title: string;
  value: number;
  sub: string;
  accent: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative overflow-hidden rounded-lg border border-[#c3c4c7] bg-white p-5 text-left shadow-xs transition hover:border-[#2271b1]"
    >
      <span className={`absolute inset-y-0 left-0 w-1.5 ${accent}`} />
      <div className="text-xs font-semibold uppercase tracking-wide text-[#646970]">
        {title}
      </div>
      <div className="mt-1 text-3xl font-bold text-[#1d2327]">{value}</div>
      <div className="mt-1 text-xs text-[#50575e]">{sub}</div>
    </button>
  );
}

/* ======================== 2. CALLBACKS INBOX ======================== */
function CallbacksTab({
  callbacks,
  onUpdateStatus,
  onDelete,
}: {
  callbacks: CallbackRow[];
  onUpdateStatus: (id: string, status: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = callbacks.filter((c) => {
    const matchesStatus = filter === "all" || (c.status || "new") === filter;
    const hay = `${c.name} ${c.phone} ${c.pickup_location || ""} ${c.note || ""}`.toLowerCase();
    const matchesQuery = !query.trim() || hay.includes(query.trim().toLowerCase());
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["all", "new", "contacted", "dispatched", "closed"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize ${
                filter === st
                  ? "bg-[#2271b1] text-white"
                  : "border border-[#c3c4c7] bg-white text-[#50575e] hover:bg-[#f6f7f7]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#8c8f94]" />
          <input
            type="text"
            placeholder="Search name, phone, area..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-9 w-64 rounded border border-[#8c8f94] bg-white pl-9 pr-3 text-xs"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#c3c4c7] bg-white shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-[#c3c4c7] bg-[#f6f7f7] text-xs uppercase text-[#50575e]">
            <tr>
              <th className="px-4 py-3">Patient / Caller</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Pickup &amp; Note</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dcdcde]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-[#646970]">
                  No matching callback requests found.
                </td>
              </tr>
            ) : (
              filtered.map((c) => (
                <tr key={c.id} className="hover:bg-[#f6f7f7]">
                  <td className="px-4 py-3 font-semibold text-[#1d2327]">
                    {c.name}
                    {c.source && (
                      <div className="text-[11px] font-normal text-[#646970]">
                        from /{c.source}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={`tel:${c.phone}`}
                      className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2.5 py-1 font-mono text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                    >
                      <PhoneCall className="h-3 w-3" />
                      {c.phone}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#50575e]">
                    <div className="font-medium text-[#1d2327]">
                      {c.pickup_location || "—"}
                    </div>
                    {c.note && <div className="mt-0.5 text-[#646970]">{c.note}</div>}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#646970]">
                    {new Date(c.created_at).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={c.status || "new"}
                      onChange={(e) => void onUpdateStatus(c.id, e.target.value)}
                      className="h-8 rounded border border-[#8c8f94] bg-white px-2 text-xs font-semibold"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="dispatched">Dispatched</option>
                      <option value="closed">Closed</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => void onDelete(c.id)}
                      className="rounded border border-[#d63638]/40 p-1.5 text-[#d63638] hover:bg-[#fcf0f1]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ======================== 3. FAQS TAB ======================== */
function FaqsTab({
  faqs,
  onReload,
  notify,
}: {
  faqs: CmsFaq[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [editing, setEditing] = useState<Partial<CmsFaq> | null>(null);
  const [saving, setSaving] = useState(false);

  async function saveFaq() {
    if (!editing?.question_en || !editing.answer_en) {
      notify("English Question & Answer are required.");
      return;
    }
    setSaving(true);
    try {
      const isNew = !editing.id;
      const res = await fetch("/api/admin/resource/faqs", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          published: true,
          sort_order: faqs.length + 1,
          question_bn: editing.question_bn || editing.question_en,
          answer_bn: editing.answer_bn || editing.answer_en,
          ...editing,
        }),
      });
      if (res.ok) {
        notify(isNew ? "FAQ added!" : "FAQ updated!");
        setEditing(null);
        await onReload();
      }
    } finally {
      setSaving(false);
    }
  }

  async function deleteFaq(id: string) {
    if (!confirm("Delete this FAQ permanently?")) return;
    const res = await fetch(`/api/admin/resource/faqs?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("FAQ deleted.");
      await onReload();
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#50575e]">
          Manage bilingual English &amp; বাংলা FAQs shown on the homepage.
        </p>
        <button
          type="button"
          onClick={() =>
            setEditing({
              question_en: "",
              answer_en: "",
              question_bn: "",
              answer_bn: "",
              sort_order: faqs.length + 1,
              published: true,
            })
          }
          className="inline-flex items-center gap-1.5 rounded bg-[#2271b1] px-4 py-2 text-sm font-semibold text-white hover:bg-[#135e96]"
        >
          <Plus className="h-4 w-4" /> Add FAQ
        </button>
      </div>

      {editing && (
        <div className="space-y-4 rounded-lg border border-[#2271b1] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#dcdcde] pb-2">
            <h3 className="font-bold">{editing.id ? "Edit FAQ" : "New FAQ"}</h3>
            <button type="button" onClick={() => setEditing(null)}>
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase text-[#2271b1]">English</div>
              <input
                placeholder="Question (English)"
                value={editing.question_en || ""}
                onChange={(e) => setEditing({ ...editing, question_en: e.target.value })}
                className="h-10 w-full rounded border border-[#8c8f94] px-3 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Answer (English)"
                value={editing.answer_en || ""}
                onChange={(e) => setEditing({ ...editing, answer_en: e.target.value })}
                className="w-full rounded border border-[#8c8f94] p-2.5 text-sm"
              />
            </div>
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase text-[#2271b1]">বাংলা</div>
              <input
                placeholder="প্রশ্ন (বাংলা)"
                value={editing.question_bn || ""}
                onChange={(e) => setEditing({ ...editing, question_bn: e.target.value })}
                className="h-10 w-full rounded border border-[#8c8f94] px-3 text-sm"
              />
              <textarea
                rows={3}
                placeholder="উত্তর (বাংলা)"
                value={editing.answer_bn || ""}
                onChange={(e) => setEditing({ ...editing, answer_bn: e.target.value })}
                className="w-full rounded border border-[#8c8f94] p-2.5 text-sm"
              />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.published ?? true}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              Published
            </label>
            <button
              type="button"
              disabled={saving}
              onClick={() => void saveFaq()}
              className="inline-flex items-center gap-1.5 rounded bg-[#2271b1] px-4 py-2 text-sm font-semibold text-white"
            >
              <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save FAQ"}
            </button>
          </div>
        </div>
      )}

      <div className="divide-y divide-[#dcdcde] rounded-lg border border-[#c3c4c7] bg-white shadow-xs">
        {faqs.map((f) => (
          <div key={f.id} className="flex items-start justify-between gap-4 p-4">
            <div>
              <div className="font-semibold text-[#1d2327]">{f.question_en}</div>
              <div className="mt-0.5 text-xs text-[#2271b1]">{f.question_bn}</div>
              <p className="mt-1 text-xs text-[#646970]">{f.answer_en}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => setEditing(f)}
                className="rounded border border-[#2271b1] px-2.5 py-1 text-xs font-semibold text-[#2271b1]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => void deleteFaq(f.id)}
                className="rounded border border-[#d63638]/40 p-1 text-[#d63638]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ======================== 4. HOSPITALS TAB ======================== */
function HospitalsTab({
  hospitals,
  onReload,
  notify,
}: {
  hospitals: CmsHospital[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [editing, setEditing] = useState<Partial<CmsHospital> | null>(null);
  const [saving, setSaving] = useState(false);

  async function saveHospital() {
    if (!editing?.name_en) {
      notify("Hospital English name is required.");
      return;
    }
    setSaving(true);
    try {
      const isNew = !editing.id;
      const res = await fetch("/api/admin/resource/hospitals", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          published: true,
          sort_order: hospitals.length + 1,
          area_en: editing.area_en || "Dhaka",
          name_bn: editing.name_bn || editing.name_en,
          area_bn: editing.area_bn || editing.area_en || "ঢাকা",
          ...editing,
        }),
      });
      if (res.ok) {
        notify(isNew ? "Hospital added!" : "Hospital updated!");
        setEditing(null);
        await onReload();
      }
    } finally {
      setSaving(false);
    }
  }

  async function deleteHospital(id: string) {
    if (!confirm("Remove this hospital?")) return;
    const res = await fetch(`/api/admin/resource/hospitals?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Hospital removed.");
      await onReload();
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#50575e]">
          Manage Dhaka partner/featured hospitals listed on the website.
        </p>
        <button
          type="button"
          onClick={() =>
            setEditing({
              name_en: "",
              area_en: "",
              name_bn: "",
              area_bn: "",
              sort_order: hospitals.length + 1,
              published: true,
            })
          }
          className="inline-flex items-center gap-1.5 rounded bg-[#2271b1] px-4 py-2 text-sm font-semibold text-white hover:bg-[#135e96]"
        >
          <Plus className="h-4 w-4" /> Add Hospital
        </button>
      </div>

      {editing && (
        <div className="space-y-4 rounded-lg border border-[#2271b1] bg-white p-5 shadow-xs">
          <div className="grid gap-3 md:grid-cols-2">
            <input
              placeholder="Hospital Name (English)"
              value={editing.name_en || ""}
              onChange={(e) => setEditing({ ...editing, name_en: e.target.value })}
              className="h-10 rounded border border-[#8c8f94] px-3 text-sm"
            />
            <input
              placeholder="Area (English, e.g. Panthapath)"
              value={editing.area_en || ""}
              onChange={(e) => setEditing({ ...editing, area_en: e.target.value })}
              className="h-10 rounded border border-[#8c8f94] px-3 text-sm"
            />
            <input
              placeholder="হাসপাতালের নাম (বাংলা)"
              value={editing.name_bn || ""}
              onChange={(e) => setEditing({ ...editing, name_bn: e.target.value })}
              className="h-10 rounded border border-[#8c8f94] px-3 text-sm"
            />
            <input
              placeholder="এলাকা (বাংলা)"
              value={editing.area_bn || ""}
              onChange={(e) => setEditing({ ...editing, area_bn: e.target.value })}
              className="h-10 rounded border border-[#8c8f94] px-3 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded border border-[#c3c4c7] px-3 py-1.5 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void saveHospital()}
              className="rounded bg-[#2271b1] px-4 py-1.5 text-xs font-semibold text-white"
            >
              {saving ? "Saving..." : "Save Hospital"}
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {hospitals.map((h) => (
          <div
            key={h.id}
            className="flex items-start justify-between gap-2 rounded-lg border border-[#c3c4c7] bg-white p-4 shadow-xs"
          >
            <div>
              <div className="font-semibold text-[#1d2327]">{h.name_en}</div>
              <div className="text-xs text-[#646970]">{h.area_en}</div>
              <div className="mt-1 text-xs text-[#2271b1]">
                {h.name_bn} · {h.area_bn}
              </div>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setEditing(h)}
                className="rounded border border-[#2271b1] px-2 py-1 text-xs font-semibold text-[#2271b1]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => void deleteHospital(h.id)}
                className="rounded border border-[#d63638]/40 p-1 text-[#d63638]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ======================== 5. REVIEWS TAB ======================== */
function ReviewsTab({
  reviews,
  onReload,
  notify,
}: {
  reviews: AdminReviewRow[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [editing, setEditing] = useState<Partial<AdminReviewRow> | null>(null);
  const [saving, setSaving] = useState(false);

  async function saveReview() {
    if (!editing?.author_name || !editing.body) {
      notify("Author name and review text are required.");
      return;
    }
    setSaving(true);
    try {
      const isNew = !editing.id;
      const res = await fetch("/api/admin/resource/reviews", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          area: "Dhaka",
          service_used: "Ambulance Service",
          rating: 5,
          published: true,
          ...editing,
        }),
      });
      if (res.ok) {
        notify(isNew ? "Review published!" : "Review updated!");
        setEditing(null);
        await onReload();
      }
    } finally {
      setSaving(false);
    }
  }

  async function deleteReview(id: string) {
    if (!confirm("Delete this review?")) return;
    const res = await fetch(`/api/admin/resource/reviews?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Review deleted.");
      await onReload();
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#50575e]">
          Manage customer testimonials displayed in the Google Reviews section.
        </p>
        <button
          type="button"
          onClick={() =>
            setEditing({
              author_name: "",
              area: "Maghbazar, Dhaka",
              service_used: "ICU Ambulance",
              rating: 5,
              body: "",
              published: true,
            })
          }
          className="inline-flex items-center gap-1.5 rounded bg-[#2271b1] px-4 py-2 text-sm font-semibold text-white hover:bg-[#135e96]"
        >
          <Plus className="h-4 w-4" /> Add Review
        </button>
      </div>

      {editing && (
        <div className="space-y-3 rounded-lg border border-[#2271b1] bg-white p-5 shadow-xs">
          <div className="grid gap-3 md:grid-cols-4">
            <input
              placeholder="Reviewer Name"
              value={editing.author_name || ""}
              onChange={(e) => setEditing({ ...editing, author_name: e.target.value })}
              className="h-10 rounded border border-[#8c8f94] px-3 text-sm"
            />
            <input
              placeholder="Area (e.g. Dhanmondi)"
              value={editing.area || ""}
              onChange={(e) => setEditing({ ...editing, area: e.target.value })}
              className="h-10 rounded border border-[#8c8f94] px-3 text-sm"
            />
            <input
              placeholder="Service Used"
              value={editing.service_used || ""}
              onChange={(e) => setEditing({ ...editing, service_used: e.target.value })}
              className="h-10 rounded border border-[#8c8f94] px-3 text-sm"
            />
            <select
              value={editing.rating ?? 5}
              onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })}
              className="h-10 rounded border border-[#8c8f94] bg-white px-3 text-sm"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Stars
                </option>
              ))}
            </select>
          </div>
          <textarea
            rows={3}
            placeholder="Review text..."
            value={editing.body || ""}
            onChange={(e) => setEditing({ ...editing, body: e.target.value })}
            className="w-full rounded border border-[#8c8f94] p-2.5 text-sm"
          />
          <div className="flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.published ?? true}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              Published
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded border border-[#c3c4c7] px-3 py-1.5 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void saveReview()}
                className="rounded bg-[#2271b1] px-4 py-1.5 text-xs font-semibold text-white"
              >
                {saving ? "Saving..." : "Save Review"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {reviews.map((r) => (
          <div
            key={r.id}
            className="rounded-lg border border-[#c3c4c7] bg-white p-4 shadow-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-semibold text-[#1d2327]">{r.author_name}</div>
                <div className="text-xs text-[#646970]">
                  {r.area} · {r.service_used} · {"★".repeat(r.rating)}
                </div>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setEditing(r)}
                  className="rounded border border-[#2271b1] px-2 py-1 text-xs font-semibold text-[#2271b1]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => void deleteReview(r.id)}
                  className="rounded border border-[#d63638]/40 p-1 text-[#d63638]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <p className="mt-2 text-sm text-[#50575e]">{r.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ======================== 6. GENERAL & SEO SETTINGS ======================== */
function GeneralSettingsTab({
  settings,
  onSave,
  saving,
}: {
  settings: CmsSettings;
  onSave: (next: CmsSettings) => Promise<void>;
  saving: boolean;
}) {
  const [form, setForm] = useState<CmsSettings>(settings);

  function setField<K extends keyof CmsSettings>(key: K, value: CmsSettings[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button
          type="button"
          disabled={saving}
          onClick={() => void onSave(form)}
          className="inline-flex items-center gap-2 rounded bg-[#2271b1] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#135e96] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save General Settings"}</span>
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Identity & Hotline */}
        <div className="space-y-3 rounded-lg border border-[#c3c4c7] bg-white p-5 shadow-xs">
          <h3 className="border-b border-[#dcdcde] pb-2 text-sm font-bold">
            Brand Identity &amp; Emergency Hotline
          </h3>
          <Field label="Brand Name (English)" value={form.brand_name_en} onChange={(v) => setField("brand_name_en", v)} />
          <Field label="Brand Name (বাংলা)" value={form.brand_name_bn} onChange={(v) => setField("brand_name_bn", v)} />
          <Field label="Tagline (English)" value={form.tagline_en} onChange={(v) => setField("tagline_en", v)} />
          <Field label="Tagline (বাংলা)" value={form.tagline_bn} onChange={(v) => setField("tagline_bn", v)} />
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Hotline Display (e.g. 01793-249305)" value={form.phone_display} onChange={(v) => setField("phone_display", v)} />
            <Field label="Tel Link Number (e.g. +8801793249305)" value={form.phone_raw} onChange={(v) => setField("phone_raw", v)} />
          </div>
        </div>

        {/* Location & Hours */}
        <div className="space-y-3 rounded-lg border border-[#c3c4c7] bg-white p-5 shadow-xs">
          <h3 className="border-b border-[#dcdcde] pb-2 text-sm font-bold">
            Dispatch Base Address &amp; Hours
          </h3>
          <Field label="Full Address (English)" value={form.address_en} onChange={(v) => setField("address_en", v)} />
          <Field label="Full Address (বাংলা)" value={form.address_bn} onChange={(v) => setField("address_bn", v)} />
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Short Address (EN)" value={form.short_address_en} onChange={(v) => setField("short_address_en", v)} />
            <Field label="Short Address (BN)" value={form.short_address_bn} onChange={(v) => setField("short_address_bn", v)} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Hours (English)" value={form.hours_en} onChange={(v) => setField("hours_en", v)} />
            <Field label="Hours (বাংলা)" value={form.hours_bn} onChange={(v) => setField("hours_bn", v)} />
          </div>
          <Field label="Google Plus Code" value={form.plus_code} onChange={(v) => setField("plus_code", v)} />
        </div>

        {/* SEO Meta */}
        <div className="space-y-3 rounded-lg border border-[#c3c4c7] bg-white p-5 shadow-xs">
          <h3 className="border-b border-[#dcdcde] pb-2 text-sm font-bold">
            SEO Title &amp; Meta Description
          </h3>
          <Field label="Default Browser / Google Title" value={form.seo_title} onChange={(v) => setField("seo_title", v)} />
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#50575e]">
              Meta Description
            </label>
            <textarea
              rows={3}
              value={form.seo_description}
              onChange={(e) => setField("seo_description", e.target.value)}
              className="w-full rounded border border-[#8c8f94] p-2.5 text-sm"
            />
          </div>
        </div>

        {/* Maps & Social */}
        <div className="space-y-3 rounded-lg border border-[#c3c4c7] bg-white p-5 shadow-xs">
          <h3 className="border-b border-[#dcdcde] pb-2 text-sm font-bold">
            Google Maps &amp; Social Links
          </h3>
          <Field label="Google Maps URL" value={form.google_maps_url} onChange={(v) => setField("google_maps_url", v)} />
          <Field label="Google Directions URL" value={form.google_directions_url} onChange={(v) => setField("google_directions_url", v)} />
          <Field label="Google Reviews URL" value={form.google_reviews_url} onChange={(v) => setField("google_reviews_url", v)} />
          <Field label="Facebook Page URL" value={form.facebook_url} onChange={(v) => setField("facebook_url", v)} />
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="X (Twitter) URL" value={form.x_url} onChange={(v) => setField("x_url", v)} />
            <Field label="YouTube URL" value={form.youtube_url} onChange={(v) => setField("youtube_url", v)} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ======================== 7. ACCOUNT & SECURITY ======================== */
function AccountSecurityTab({
  user,
  onUpdated,
  notify,
}: {
  user: AdminUser;
  onUpdated: (user: AdminUser) => void;
  notify: (msg: string) => void;
}) {
  const [newUsername, setNewUsername] = useState(user.username);
  const [displayName, setDisplayName] = useState(user.display_name);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newUsername,
          displayName,
          newPassword: newPassword || undefined,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; user?: AdminUser };
      if (!res.ok || !data.user) {
        notify(data.error || "Could not update profile.");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      onUpdated(data.user);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleUpdate}
      className="max-w-xl space-y-4 rounded-lg border border-[#c3c4c7] bg-white p-6 shadow-xs"
    >
      <h3 className="border-b border-[#dcdcde] pb-2 text-base font-bold">
        Admin Username &amp; Password
      </h3>
      <Field label="Username" value={newUsername} onChange={setNewUsername} />
      <Field label="Display Name" value={displayName} onChange={setDisplayName} />
      <div>
        <label className="mb-1 block text-xs font-semibold text-[#50575e]">
          Current Password (required to save)
        </label>
        <input
          type="password"
          required
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="h-10 w-full rounded border border-[#8c8f94] px-3 text-sm"
        />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-[#50575e]">
          New Password (leave blank to keep current)
        </label>
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="Minimum 6 characters"
          className="h-10 w-full rounded border border-[#8c8f94] px-3 text-sm"
        />
      </div>
      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 rounded bg-[#2271b1] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#135e96] disabled:opacity-60"
      >
        <Save className="h-4 w-4" />
        <span>{saving ? "Updating..." : "Update Admin Profile"}</span>
      </button>
    </form>
  );
}

function Field({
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
