"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/auth-shell";

// dover-gain-efficient: sample channel credentials until a settings API exists

const input = "w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 font-mono text-xs text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary";

type Settings = {
  phone: string;
  email: string;
  whatsapp: string;
  telephony: string;
  engage: string;
  ytHandle: string;
  ytKey: string;
  igHandle: string;
  igToken: string;
  waId: string;
  waToken: string;
  webUser: string;
  webPass: string;
};

const START: Settings = {
  phone: "+91 99022 17765",
  email: "satish@brandigiops.com",
  whatsapp: "+91 99022 17765",
  telephony: "Plivo",
  engage: "surya@",
  ytHandle: "@BranDigiOps",
  ytKey: "yt_live_9834kL20x",
  igHandle: "@brandigiops.ai",
  igToken: "ig_meta_7741aZ9p",
  waId: "109482736451",
  waToken: "wa_biz_5520mQ8n",
  webUser: "admin@brandigiops.com",
  webPass: "wp_app_6190zX4c",
};

const TRACES = [
  { time: "12:31:04", agent: "Brand", text: "Rich Brand Profile synced across 5 extracted domains (brandigiops.com)." },
  { time: "12:28:40", agent: "Settings", text: "Verified Plivo outbound telephony and Email Engage agent surya@." },
  { time: "12:24:15", agent: "Settings", text: "YouTube, Instagram, and WhatsApp Business tokens active (no expiry alerts)." },
  { time: "12:19:02", agent: "Team", text: "Growth Pro plan active: 4 of 10 user seats assigned (1 pending invite)." },
];

function Secret({ value }: { value: string }) {
  const [shown, setShown] = useState(false);
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="font-mono text-xs">{shown ? value : "••••••••••••"}</span>
      <button aria-label={shown ? "Hide secret" : "Reveal secret"} className="text-on-surface-variant hover:text-primary" type="button" onClick={() => setShown((open) => !open)}>
        <Icon name={shown ? "visibility_off" : "visibility"} size={15} />
      </button>
    </span>
  );
}

function SecretField({ label, name, value }: { label: string; name: string; value: string }) {
  const [shown, setShown] = useState(false);
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-on-surface-variant">{label}</span>
      <span className="relative flex items-center">
        <input className={`${input} pr-8`} name={name} type={shown ? "text" : "password"} defaultValue={value} />
        <button aria-label={`Toggle ${label}`} className="absolute right-2 text-on-surface-variant hover:text-primary" type="button" onClick={() => setShown((open) => !open)}>
          <Icon name={shown ? "visibility_off" : "visibility"} size={16} />
        </button>
      </span>
    </label>
  );
}

function Cred({ icon, iconClass, title, badge, badgeClass, children }: { icon: string; iconClass: string; title: string; badge: string; badgeClass: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 rounded-xl border border-outline-variant/80 bg-surface-low/60 p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <Icon name={icon} className={iconClass} size={18} />
          {title}
        </h3>
        <span className={`rounded-full px-2 py-0.5 text-xs ${badgeClass}`}>{badge}</span>
      </div>
      {children}
    </div>
  );
}

export function SettingsPanel({ onSaved }: { onSaved: (message: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [settings, setSettings] = useState(START);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = Object.fromEntries([...data.entries()].map(([key, value]) => [key, String(value).trim()])) as Settings;
    if (!next.engage) next.engage = "Not set";
    setSettings(next);
    setEditing(false);
    onSaved(`Settings saved (${next.telephony} • Email Engage: ${next.engage})`);
  }

  return (
    <section id="section-settings" className="flex scroll-mt-20 flex-col gap-5 rounded-xl border border-outline-variant bg-surface-lowest p-4 shadow-sm md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/70 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-fixed text-primary">
            <Icon name="tune" className="icon-filled" size={20} />
          </span>
          <div>
            <h2 className="font-headline text-lg font-semibold">My Settings</h2>
            <p className="text-sm text-on-surface-variant">Communication channels, telephony, Email Engage, social tokens, and website access.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-secondary-container px-2.5 py-1 text-xs text-on-secondary-container">{editing ? "Editing" : "Credentials Set"}</span>
          {editing ? null : (
            <button className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-on-primary hover:bg-primary-container" type="button" onClick={() => setEditing(true)}>
              <Icon name="edit" size={16} />
              Edit Settings
            </button>
          )}
        </div>
      </div>

      {editing ? (
        <form className="flex flex-col gap-4" onSubmit={save}>
          <div className="flex flex-col gap-4 rounded-xl border border-outline-variant/80 bg-surface-low/60 p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <Icon name="call" className="text-primary" size={18} />
              Contact Channels, Telephony & Email Engage
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <label className="block"><span className="mb-1 block text-xs text-on-surface-variant">Phone No</span><input className={input} name="phone" defaultValue={settings.phone} /></label>
              <label className="block"><span className="mb-1 block text-xs text-on-surface-variant">Email ID</span><input className={input} name="email" type="email" defaultValue={settings.email} /></label>
              <label className="block"><span className="mb-1 block text-xs text-on-surface-variant">WhatsApp</span><input className={input} name="whatsapp" defaultValue={settings.whatsapp} /></label>
            </div>
            <div className="grid grid-cols-1 gap-4 border-t border-outline-variant/60 pt-3 md:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-xs text-on-surface-variant">Telephony Provider</span>
                <select className={`${input} font-sans text-sm`} name="telephony" defaultValue={settings.telephony}>
                  {["Plivo", "Twilio", "Exotel"].map((name) => <option key={name}>{name}</option>)}
                </select>
                <span className="mt-1 block text-xs text-on-surface-variant">Outbound calls for this client will use the selected provider.</span>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs text-on-surface-variant">Email Engage Agent Name</span>
                <input className={input} name="engage" defaultValue={settings.engage} />
                <span className="mt-1 block text-xs text-on-surface-variant">Opened from Leads → Open Email Engage. Leave empty to create later.</span>
              </label>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Cred icon="smart_display" iconClass="text-error" title="YouTube Credentials" badge="Connected" badgeClass="bg-secondary-container text-on-secondary-container">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block"><span className="mb-1 block text-xs text-on-surface-variant">Channel Handle</span><input className={input} name="ytHandle" defaultValue={settings.ytHandle} /></label>
                <SecretField label="OAuth / API Key" name="ytKey" value={settings.ytKey} />
              </div>
            </Cred>
            <Cred icon="photo_camera" iconClass="text-primary" title="Instagram Credentials" badge="Connected" badgeClass="bg-secondary-container text-on-secondary-container">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block"><span className="mb-1 block text-xs text-on-surface-variant">Business Account</span><input className={input} name="igHandle" defaultValue={settings.igHandle} /></label>
                <SecretField label="Meta Graph Token" name="igToken" value={settings.igToken} />
              </div>
            </Cred>
            <Cred icon="chat" iconClass="text-secondary" title="WhatsApp Business" badge="Verified" badgeClass="bg-secondary-container text-on-secondary-container">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block"><span className="mb-1 block text-xs text-on-surface-variant">WABA Phone ID</span><input className={input} name="waId" defaultValue={settings.waId} /></label>
                <SecretField label="Permanent Token" name="waToken" value={settings.waToken} />
              </div>
            </Cred>
            <Cred icon="language" iconClass="text-primary" title="Website Credentials" badge="WordPress / CMS" badgeClass="bg-primary-fixed text-on-primary-fixed-variant">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block"><span className="mb-1 block text-xs text-on-surface-variant">CMS Admin Login</span><input className={input} name="webUser" defaultValue={settings.webUser} /></label>
                <SecretField label="CMS App Password" name="webPass" value={settings.webPass} />
              </div>
            </Cred>
          </div>
          <div className="flex justify-end">
            <button className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-on-primary hover:bg-primary-container" type="submit">
              <Icon name="save" size={16} />
              Save Settings
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 rounded-xl border border-outline-variant/80 bg-surface-low/60 p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Icon name="call" className="text-primary" size={18} />
                Contact Channels, Telephony & Email Engage
              </h3>
              <span className="rounded-full bg-secondary-container px-2 py-0.5 text-xs text-on-secondary-container">Saved</span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <p><span className="block text-xs text-on-surface-variant">Phone No</span><span className="font-mono text-xs font-medium">{settings.phone}</span></p>
              <p><span className="block text-xs text-on-surface-variant">Email ID</span><span className="font-mono text-xs font-medium">{settings.email}</span></p>
              <p><span className="block text-xs text-on-surface-variant">WhatsApp</span><span className="font-mono text-xs font-medium">{settings.whatsapp}</span></p>
            </div>
            <div className="grid grid-cols-1 gap-4 border-t border-outline-variant/60 pt-3 sm:grid-cols-2">
              <p>
                <span className="block text-xs text-on-surface-variant">Telephony Provider</span>
                <span className="mt-0.5 flex items-center gap-2"><span className="text-sm font-medium">{settings.telephony}</span><span className="rounded-full bg-primary-fixed px-2 py-0.5 text-xs text-on-primary-fixed-variant">Outbound Calls</span></span>
              </p>
              <p>
                <span className="block text-xs text-on-surface-variant">Email Engage Agent Name</span>
                <span className="mt-0.5 flex items-center gap-2"><span className="font-mono text-xs font-medium">{settings.engage}</span><span className="rounded-full bg-secondary-container px-2 py-0.5 text-xs text-on-secondary-container">Active</span></span>
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Cred icon="smart_display" iconClass="text-error" title="YouTube Credentials" badge="Connected" badgeClass="bg-secondary-container text-on-secondary-container">
              <div className="grid grid-cols-2 gap-3"><p><span className="block text-xs text-on-surface-variant">Channel Handle</span><span className="font-mono text-xs">{settings.ytHandle}</span></p><p><span className="block text-xs text-on-surface-variant">OAuth / API Key</span><Secret value={settings.ytKey} /></p></div>
            </Cred>
            <Cred icon="photo_camera" iconClass="text-primary" title="Instagram Credentials" badge="Connected" badgeClass="bg-secondary-container text-on-secondary-container">
              <div className="grid grid-cols-2 gap-3"><p><span className="block text-xs text-on-surface-variant">Business Account</span><span className="font-mono text-xs">{settings.igHandle}</span></p><p><span className="block text-xs text-on-surface-variant">Meta Graph Token</span><Secret value={settings.igToken} /></p></div>
            </Cred>
            <Cred icon="chat" iconClass="text-secondary" title="WhatsApp Business" badge="Verified" badgeClass="bg-secondary-container text-on-secondary-container">
              <div className="grid grid-cols-2 gap-3"><p><span className="block text-xs text-on-surface-variant">WABA Phone ID</span><span className="font-mono text-xs">{settings.waId}</span></p><p><span className="block text-xs text-on-surface-variant">Permanent Token</span><Secret value={settings.waToken} /></p></div>
            </Cred>
            <Cred icon="language" iconClass="text-primary" title="Website Credentials" badge="WordPress / CMS" badgeClass="bg-primary-fixed text-on-primary-fixed-variant">
              <div className="grid grid-cols-2 gap-3"><p><span className="block text-xs text-on-surface-variant">CMS Admin Login</span><span className="font-mono text-xs">{settings.webUser}</span></p><p><span className="block text-xs text-on-surface-variant">CMS App Password</span><Secret value={settings.webPass} /></p></div>
            </Cred>
          </div>
        </div>
      )}
    </section>
  );
}

export function AgentTrace() {
  const [open, setOpen] = useState(true);
  const [filter, setFilter] = useState("All");
  const [items, setItems] = useState(TRACES);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = String(data.get("goal") ?? "").trim();
    if (!text) return;
    const time = new Date().toTimeString().slice(0, 8);
    setItems((current) => [{ time, agent: "Brand", text }, ...current]);
    event.currentTarget.reset();
  }

  const shown = items.filter((item) => filter === "All" || item.agent === filter);

  return (
    <aside className={`flex w-full shrink-0 flex-col border-t border-outline-variant bg-surface-lowest pb-24 xl:sticky xl:top-14 xl:h-[calc(100vh-3.5rem)] xl:border-l xl:border-t-0 xl:pb-0 ${open ? "xl:w-96" : "xl:w-14"}`}>
      <div className={`flex items-center justify-between border-b border-outline-variant p-4 ${open ? "" : "xl:justify-center"}`}>
        <h2 className={`flex items-center gap-2 text-sm font-semibold ${open ? "" : "xl:hidden"}`}>
          <Icon name="psychology" className="icon-filled text-primary" />
          AI Agent & Live Trace
        </h2>
        <span className="flex items-center gap-2">
          {open ? <span className="rounded-full bg-primary-fixed px-2 py-0.5 text-xs text-primary">Live</span> : null}
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Collapse AI pane" : "Expand AI pane"}
            className="rounded-lg p-1 text-on-surface-variant hover:bg-surface-low hover:text-primary"
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "right_panel_close" : "psychology"} size={20} />
          </button>
        </span>
      </div>
      {open ? (
      <>
      <div className="flex items-center gap-1.5 border-b border-outline-variant px-4 pb-2 pt-3" role="tablist">
        {["All", "Brand", "Settings", "Team"].map((name) => (
          <button
            key={name}
            className={`rounded-full px-3 py-1 text-xs ${filter === name ? "bg-primary-container text-on-primary" : "text-on-surface-variant hover:bg-surface-low"}`}
            type="button"
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3 border-b border-outline-variant bg-surface-low/40 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-on-surface-variant">PROFILE & CREDENTIAL GUARD</span>
          <span className="font-mono text-xs text-primary">Guardrails On</span>
        </div>
        <div>
          <div className="flex items-center justify-between text-sm"><span>Brand DNA Sync</span><span className="font-mono text-xs text-primary">Auto 95%</span></div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-container"><div className="h-full w-[95%] rounded-full bg-primary-container" /></div>
        </div>
        <div>
          <div className="flex items-center justify-between text-sm"><span>Channel Health</span><span className="font-mono text-xs text-secondary">100% Verified</span></div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-container"><div className="h-full w-full rounded-full bg-secondary" /></div>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
        {shown.map((item) => (
          <div key={`${item.time}-${item.text}`} className="flex flex-col gap-1 border-b border-outline-variant/50 pb-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-on-surface-variant">{item.time}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs ${item.agent === "Settings" ? "bg-secondary-container/50 text-secondary" : item.agent === "Team" ? "bg-tertiary-fixed/60 text-on-tertiary-fixed-variant" : "bg-primary-fixed text-primary"}`}>{item.agent}</span>
            </div>
            <p className="font-mono text-xs">{item.text}</p>
          </div>
        ))}
      </div>
      <form className="border-t border-outline-variant p-4" onSubmit={send}>
        <label className="sr-only" htmlFor="goal-input">Goal Composer</label>
        <div className="flex items-center gap-2 rounded-xl border border-outline-variant bg-surface px-3 py-2 focus-within:border-primary-container focus-within:ring-1 focus-within:ring-primary-container">
          <Icon name="auto_awesome" className="text-primary" size={18} />
          <input id="goal-input" name="goal" className="flex-1 bg-transparent text-sm outline-none placeholder:text-on-surface-variant" placeholder="Instruct agents (e.g. Rescan competitors)..." />
          <button aria-label="Send instruction" className="rounded-lg bg-primary-container p-1.5 text-on-primary hover:bg-primary" type="submit">
            <Icon name="arrow_upward" size={16} />
          </button>
        </div>
      </form>
      </>
      ) : null}
    </aside>
  );
}
