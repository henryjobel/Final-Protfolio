"use client";
import { useEffect, useState } from "react";

type Settings = {
  hero: {
    name: string;
    tagline: string;
    taglineRight: string;
    bookingUrl: string;
    github: string;
    linkedin: string;
    twitter: string;
    contra: string;
  };
  about: {
    title: string;
    bio1: string;
    bio2: string;
    bio3: string;
    bio4: string;
    frontendTools: string;
    uiLibraries: string;
    designTools: string;
  };
  contact: { email: string };
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
    ogImage: string;
    googleAnalyticsId: string;
    googleVerification: string;
  };
};

const defaultSeo = {
  metaTitle: "",
  metaDescription: "",
  keywords: "",
  ogImage: "",
  googleAnalyticsId: "",
  googleVerification: "",
};

export default function AdminSettings() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"hero" | "about" | "contact" | "seo">("hero");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((data) => {
        setSettings({ ...data, seo: { ...defaultSeo, ...(data.seo ?? {}) } });
        setLoading(false);
      });
  }, []);

  async function handleSave() {
    if (!settings) return;
    setSaving(true);
    await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  if (loading || !settings) {
    return <div className="text-[#e4ded7]/50 text-center py-20">Loading...</div>;
  }

  const inputClass = "w-full bg-[#0E1016] border border-[#2a2d3a] rounded-lg px-4 py-3 text-[#e4ded7] placeholder-[#e4ded7]/30 focus:outline-none focus:border-[#e4ded7]/40 transition text-sm";
  const labelClass = "block text-sm font-medium text-[#e4ded7]/70 mb-2";
  const hintClass = "text-xs text-[#e4ded7]/30 mt-1";

  const tabs = [
    { id: "hero" as const, label: "Hero" },
    { id: "about" as const, label: "About" },
    { id: "contact" as const, label: "Contact" },
    { id: "seo" as const, label: "SEO & Analytics" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#e4ded7]">Settings</h1>
          <p className="text-[#e4ded7]/50 mt-1">Manage your portfolio content</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-[#e4ded7] text-[#0E1016] font-semibold px-6 py-2.5 rounded-lg hover:bg-white transition disabled:opacity-50"
        >
          {saving ? "Saving..." : saved ? "Saved ✓" : "Save Changes"}
        </button>
      </div>

      <div className="flex gap-1 bg-[#1a1d27] border border-[#2a2d3a] rounded-xl p-1 mb-8 w-fit flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === tab.id
                ? "bg-[#e4ded7] text-[#0E1016]"
                : "text-[#e4ded7]/60 hover:text-[#e4ded7]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-[#1a1d27] border border-[#2a2d3a] rounded-2xl p-8 space-y-6 max-w-3xl">
        {activeTab === "hero" && (
          <>
            <div>
              <label className={labelClass}>Your Name</label>
              <input value={settings.hero.name} onChange={(e) => setSettings((s) => s ? ({ ...s, hero: { ...s.hero, name: e.target.value } }) : s)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Tagline (left)</label>
              <textarea rows={2} value={settings.hero.tagline} onChange={(e) => setSettings((s) => s ? ({ ...s, hero: { ...s.hero, tagline: e.target.value } }) : s)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Tagline (right)</label>
              <textarea rows={2} value={settings.hero.taglineRight} onChange={(e) => setSettings((s) => s ? ({ ...s, hero: { ...s.hero, taglineRight: e.target.value } }) : s)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Book a Call URL</label>
              <input value={settings.hero.bookingUrl} onChange={(e) => setSettings((s) => s ? ({ ...s, hero: { ...s.hero, bookingUrl: e.target.value } }) : s)} className={inputClass} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>GitHub URL</label>
                <input value={settings.hero.github} onChange={(e) => setSettings((s) => s ? ({ ...s, hero: { ...s.hero, github: e.target.value } }) : s)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>LinkedIn URL</label>
                <input value={settings.hero.linkedin} onChange={(e) => setSettings((s) => s ? ({ ...s, hero: { ...s.hero, linkedin: e.target.value } }) : s)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Twitter URL</label>
                <input value={settings.hero.twitter} onChange={(e) => setSettings((s) => s ? ({ ...s, hero: { ...s.hero, twitter: e.target.value } }) : s)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Contra URL</label>
                <input value={settings.hero.contra} onChange={(e) => setSettings((s) => s ? ({ ...s, hero: { ...s.hero, contra: e.target.value } }) : s)} className={inputClass} />
              </div>
            </div>
          </>
        )}

        {activeTab === "about" && (
          <>
            <div>
              <label className={labelClass}>About Section Title</label>
              <textarea rows={2} value={settings.about.title} onChange={(e) => setSettings((s) => s ? ({ ...s, about: { ...s.about, title: e.target.value } }) : s)} className={inputClass} />
            </div>
            {[1, 2, 3, 4].map((n) => (
              <div key={n}>
                <label className={labelClass}>Bio Paragraph {n}</label>
                <textarea rows={3} value={(settings.about as any)[`bio${n}`]} onChange={(e) => setSettings((s) => s ? ({ ...s, about: { ...s.about, [`bio${n}`]: e.target.value } }) : s)} className={inputClass} />
              </div>
            ))}
            <div>
              <label className={labelClass}>Frontend Tools</label>
              <textarea rows={2} value={settings.about.frontendTools} onChange={(e) => setSettings((s) => s ? ({ ...s, about: { ...s.about, frontendTools: e.target.value } }) : s)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>UI Libraries</label>
              <textarea rows={2} value={settings.about.uiLibraries} onChange={(e) => setSettings((s) => s ? ({ ...s, about: { ...s.about, uiLibraries: e.target.value } }) : s)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Design Tools</label>
              <input value={settings.about.designTools} onChange={(e) => setSettings((s) => s ? ({ ...s, about: { ...s.about, designTools: e.target.value } }) : s)} className={inputClass} />
            </div>
          </>
        )}

        {activeTab === "contact" && (
          <div>
            <label className={labelClass}>Contact Email</label>
            <input type="email" value={settings.contact.email} onChange={(e) => setSettings((s) => s ? ({ ...s, contact: { ...s.contact, email: e.target.value } }) : s)} className={inputClass} />
          </div>
        )}

        {activeTab === "seo" && (
          <>
            <div className="pb-4 border-b border-[#2a2d3a]">
              <h2 className="text-[#e4ded7] font-semibold mb-1">Meta Tags</h2>
              <p className="text-[#e4ded7]/40 text-xs">Google search-এ কি দেখাবে সেটা control করো</p>
            </div>
            <div>
              <label className={labelClass}>Site Title</label>
              <input
                value={settings.seo.metaTitle}
                onChange={(e) => setSettings((s) => s ? ({ ...s, seo: { ...s.seo, metaTitle: e.target.value } }) : s)}
                placeholder="Henry Jobel — Frontend Engineer & Web Designer"
                className={inputClass}
              />
              <p className={hintClass}>Google-এ প্রথমে এই title দেখাবে। ৬০ character-এর মধ্যে রাখো।</p>
            </div>
            <div>
              <label className={labelClass}>Meta Description</label>
              <textarea
                rows={3}
                value={settings.seo.metaDescription}
                onChange={(e) => setSettings((s) => s ? ({ ...s, seo: { ...s.seo, metaDescription: e.target.value } }) : s)}
                placeholder="Henry Jobel is a Frontend Engineer based in Dhaka, Bangladesh..."
                className={inputClass}
              />
              <p className={hintClass}>Google search result-এ title-এর নিচে দেখাবে। ১৬০ character-এর মধ্যে রাখো।</p>
            </div>
            <div>
              <label className={labelClass}>Keywords</label>
              <textarea
                rows={2}
                value={settings.seo.keywords}
                onChange={(e) => setSettings((s) => s ? ({ ...s, seo: { ...s.seo, keywords: e.target.value } }) : s)}
                placeholder="frontend developer, React developer, web designer, Dhaka"
                className={inputClass}
              />
              <p className={hintClass}>Comma দিয়ে আলাদা করো। যেমন: frontend developer, React, Next.js</p>
            </div>
            <div>
              <label className={labelClass}>OG Image URL (Social Share Image)</label>
              <input
                value={settings.seo.ogImage}
                onChange={(e) => setSettings((s) => s ? ({ ...s, seo: { ...s.seo, ogImage: e.target.value } }) : s)}
                placeholder="https://..."
                className={inputClass}
              />
              <p className={hintClass}>Facebook/LinkedIn-এ share করলে এই image দেখাবে। ১২০০×৬৩০ px হলে ভালো।</p>
            </div>

            <div className="pt-4 border-t border-[#2a2d3a]">
              <h2 className="text-[#e4ded7] font-semibold mb-1">Google Tools</h2>
              <p className="text-[#e4ded7]/40 text-xs">Google Analytics ও Search Console connect করো</p>
            </div>
            <div>
              <label className={labelClass}>Google Analytics ID</label>
              <input
                value={settings.seo.googleAnalyticsId}
                onChange={(e) => setSettings((s) => s ? ({ ...s, seo: { ...s.seo, googleAnalyticsId: e.target.value } }) : s)}
                placeholder="G-XXXXXXXXXX"
                className={inputClass}
              />
              <p className={hintClass}>Google Analytics 4 → Admin → Data Streams → Measurement ID</p>
            </div>
            <div>
              <label className={labelClass}>Google Search Console Verification Code</label>
              <input
                value={settings.seo.googleVerification}
                onChange={(e) => setSettings((s) => s ? ({ ...s, seo: { ...s.seo, googleVerification: e.target.value } }) : s)}
                placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                className={inputClass}
              />
              <p className={hintClass}>Search Console → Add property → HTML tag → content=&quot;...&quot; এর ভেতরের code</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
