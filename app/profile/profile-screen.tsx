"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { signOut } from "@/lib/account-actions";
import { BrandProfile } from "./brand-profile";
import { AgentTrace, SettingsPanel } from "./settings-panel";

// dover-gain-efficient: profile edits stay in this component until a profile API exists

type User = { id: number; name: string; email: string; role: string; verified: boolean };

type Profile = { name: string; email: string; phone: string; website: string; plan: string };
type Business = {
  name: string;
  owner: string;
  category: string;
  idType: string;
  idNumber: string;
  whatsapp: string;
  type: string;
  ownerLabel: string;
  description: string;
};

const PLANS: Record<string, { price: number; detail: string }> = {
  "Starter — Monthly": { price: 49, detail: "Core agents for a single workspace" },
  "Growth Pro — Annual": { price: 149, detail: "All 5 AI Growth Agents + Team Access" },
  "Enterprise — Custom": { price: 399, detail: "Custom agents, seats, and support" },
};

const RAIL = [
  { icon: "dashboard", label: "Command Center" },
  { icon: "radar", label: "Strategy & Radar" },
  { icon: "edit_note", label: "Content Studio" },
  { icon: "group_add", label: "Lead Engine" },
  { icon: "analytics", label: "Traction & Attribution" },
];

const MOBILE_NAV = [
  { icon: "dashboard", label: "Command" },
  { icon: "radar", label: "Radar" },
  { icon: "edit_note", label: "Studio" },
  { icon: "group_add", label: "Leads" },
  { icon: "analytics", label: "Traction" },
];

const SEED_USERS: User[] = [
  { id: 1, name: "Satish Asapu", email: "satish@brandigiops.com", role: "Owner", verified: true },
  { id: 2, name: "Ananya Rao", email: "ananya@brandigiops.com", role: "Admin", verified: true },
  { id: 3, name: "Rohan Mehta", email: "rohan@brandigiops.com", role: "Editor", verified: true },
  { id: 4, name: "Kavya Nair", email: "kavya@brandigiops.com", role: "Viewer", verified: false },
];

const field =
  "w-full rounded-lg border border-outline-variant bg-surface px-3 py-1.5 text-sm text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary";
const ghost =
  "rounded-lg border border-outline-variant bg-surface px-3.5 py-1.5 text-sm font-medium text-on-surface hover:bg-surface-low";
const solid =
  "rounded-lg bg-primary px-4 py-1.5 text-sm font-medium text-on-primary hover:bg-primary-container";

function Icon({ name, filled, size = 20, className = "" }: { name: string; filled?: boolean; size?: number; className?: string }) {
  return (
    <span className={`material-symbols-outlined ${filled ? "icon-filled" : ""} ${className}`} style={{ fontSize: size }}>
      {name}
    </span>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-on-surface-variant">{label}</span>
      {children}
    </label>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

export function ProfileScreen() {
  const [paused, setPaused] = useState(false);
  const [section, setSection] = useState("primary");
  const [toast, setToast] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [businessOpen, setBusinessOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [profile, setProfile] = useState<Profile>({
    name: "Satish Asapu",
    email: "satish@brandigiops.com",
    phone: "+91 99022 17765",
    website: "brandigiops.com",
    plan: "Growth Pro — Annual",
  });
  const [business, setBusiness] = useState<Business>({
    name: "BranDigiOps Marketing",
    owner: "Satish Asapu",
    category: "Digital marketing services",
    idType: "GST",
    idNumber: "29AGTPK1561B1ZC",
    whatsapp: "9902217765",
    type: "Global Startup",
    ownerLabel: "Satish Asapu",
    description:
      "BranDigiOps Marketing is a digital marketing company offering AI-powered marketing solutions to help businesses grow online. We specialize in SEO, social media marketing, content marketing, paid advertising, lead generation, and digital strategy. Our goal is to strengthen brands, reach the right audience, improve online visibility, and drive measurable business growth.",
  });
  const [users, setUsers] = useState<User[]>(SEED_USERS);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const plan = PLANS[profile.plan] ?? PLANS["Growth Pro — Annual"];
  const seats = `${users.length} / 10`;

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setProfile({
      name: String(data.get("name") || profile.name).trim(),
      email: String(data.get("email") || profile.email).trim(),
      phone: String(data.get("phone") || profile.phone).trim(),
      website: String(data.get("website") || profile.website).trim(),
      plan: String(data.get("plan") || profile.plan),
    });
    setProfileOpen(false);
    setToast("Profile and subscription updated");
  }

  function saveBusiness(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (key: keyof Business) => String(data.get(key) ?? "").trim();
    setBusiness({
      name: text("name"),
      owner: text("owner"),
      category: text("category"),
      idType: String(data.get("idType") || business.idType),
      idNumber: text("idNumber"),
      whatsapp: text("whatsapp"),
      type: text("type"),
      ownerLabel: text("ownerLabel") || "N/A",
      description: text("description"),
    });
    setBusinessOpen(false);
    setToast("Basic information updated");
  }

  function invite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    if (!name || !email) return;
    setUsers((current) => [
      ...current,
      { id: Date.now(), name, email, role: String(data.get("role") ?? "Editor"), verified: false },
    ]);
    event.currentTarget.reset();
    setInviteOpen(false);
    setToast(`Invitation & verification link sent to ${email}`);
  }

  function saveUser(event: FormEvent<HTMLFormElement>, user: User) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || user.email).trim();
    setUsers((current) =>
      current.map((item) =>
        item.id === user.id
          ? {
              ...item,
              name: String(data.get("name") || item.name).trim(),
              email,
              role: item.role === "Owner" ? "Owner" : String(data.get("role") || item.role),
              verified: email !== item.email ? false : item.verified,
            }
          : item,
      ),
    );
    setEditingId(null);
    setToast("User details updated");
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-on-surface">
      <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-white/10 bg-inverse-surface px-4 text-white md:px-6">
        <div className="flex items-center gap-6">
          <img alt="BranDigiOps" className="h-7 w-auto object-contain md:h-9" src="/logo.png" />
          <div className="hidden h-4 w-px bg-white/15 md:block" />
          <nav className="hidden items-center gap-4 text-sm md:flex">
            <span className="font-medium text-white/75">Fintech Q3 ABM</span>
            <span className="text-white/30">/</span>
            <span className="border-b-2 border-primary-container pb-1 font-semibold text-inverse-primary">My Brand Profile</span>
          </nav>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <div className="flex items-center gap-1.5 rounded-full border border-secondary-fixed/30 bg-secondary/20 px-2.5 py-1 md:gap-2 md:px-3">
            <span className={`h-1.5 w-1.5 rounded-full md:h-2 md:w-2 ${paused ? "bg-error-container" : "bg-secondary-fixed"}`} />
            <span className="text-xs font-medium text-secondary-fixed md:hidden">{paused ? "Paused" : "4 Active"}</span>
            <span className="hidden text-sm font-medium text-secondary-fixed md:inline">
              {paused ? "Agents Paused" : "4 Agents Running"}
            </span>
          </div>
          <button
            className="hidden items-center gap-1.5 rounded-lg border border-error/40 bg-error/20 px-3 py-1.5 text-sm font-medium text-error-container hover:bg-error/30 md:flex"
            type="button"
            onClick={() => setPaused((value) => !value)}
          >
            <Icon name={paused ? "play_circle" : "pause_circle"} size={16} />
            {paused ? "Resume All Agents" : "Pause All Agents"}
          </button>
          <div className="hidden h-4 w-px bg-white/15 md:mx-1 md:block" />
          <button aria-label="Notifications" className="relative rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white" type="button">
            <Icon name="notifications" size={18} />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-primary-container" />
          </button>
          <span aria-current="page" aria-label="My Profile" className="hidden rounded-lg bg-white/15 p-1.5 text-white md:inline-flex">
            <Icon name="settings" filled />
          </span>
          <div className="ml-1 flex items-center gap-1.5 border-l border-white/15 pl-1.5 md:gap-2.5 md:pl-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary-container bg-primary-fixed text-[10px] font-semibold text-on-primary-fixed-variant md:h-8 md:w-8 md:text-xs">
              {initials(profile.name)}
            </span>
            <span className="hidden flex-col leading-tight lg:flex">
              <span className="text-xs font-medium text-white">{profile.name.split(" ")[0]}</span>
              <span className="font-mono text-[11px] text-white/70">{profile.email}</span>
            </span>
            <form action={signOut}>
              <button
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/10 px-1.5 py-1.5 text-xs text-white hover:bg-white/20 md:px-2.5"
                title="Sign Out"
                type="submit"
              >
                <Icon name="logout" size={16} />
                <span className="hidden lg:inline">Sign Out</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="flex items-center justify-between border-b border-outline-variant bg-surface-lowest px-4 py-2 md:hidden">
        <p className="text-sm">
          <span className="text-xs text-on-surface-variant">Account: </span>
          <span className="font-semibold text-primary">My Brand Profile</span>
        </p>
        <span className="rounded-full bg-secondary-container px-2 py-0.5 text-xs text-on-secondary-container">Growth Pro</span>
      </div>

      <div className="flex min-h-0 flex-1">
        <aside className="z-20 hidden w-16 shrink-0 flex-col items-center justify-between border-r border-outline-variant bg-surface-lowest py-4 md:flex">
          <div className="flex w-full flex-col items-center gap-3">
            {RAIL.map((item) => (
              <span
                className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-on-surface-variant"
                key={item.label}
                title={item.label}
              >
                <Icon name={item.icon} />
                <span className="pointer-events-none absolute left-full z-30 ml-2.5 whitespace-nowrap rounded-lg bg-inverse-surface px-2.5 py-1 text-xs text-inverse-on-surface opacity-0 shadow-md group-hover:opacity-100">
                  {item.label}
                </span>
              </span>
            ))}
          </div>
          <div className="flex w-full flex-col items-center gap-2">
            <button
              className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-error hover:bg-error-container/50"
              title={paused ? "Resume All Agents" : "Pause All Agents"}
              type="button"
              onClick={() => setPaused((value) => !value)}
            >
              <Icon name={paused ? "play_circle" : "pause_circle"} />
              <span className="pointer-events-none absolute left-full z-30 ml-2.5 whitespace-nowrap rounded-lg bg-inverse-surface px-2.5 py-1 text-xs text-inverse-on-surface opacity-0 shadow-md group-hover:opacity-100">
                {paused ? "Resume All Agents" : "Pause All Agents"}
              </span>
            </button>
            <span
              aria-current="page"
              className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary-fixed text-primary"
              title="My Brand Profile"
            >
              <Icon name="manage_accounts" filled />
              <span className="pointer-events-none absolute left-full z-30 ml-2.5 whitespace-nowrap rounded-lg bg-inverse-surface px-2.5 py-1 text-xs text-inverse-on-surface opacity-0 shadow-md group-hover:opacity-100">
                My Brand Profile
              </span>
            </span>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col xl:flex-row">
        <main className="flex min-w-0 flex-1 flex-col gap-5 p-4 pb-8 md:gap-6 md:p-6 lg:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-headline text-headline-md font-semibold text-on-surface">My Brand Profile</h1>
              <p className="mt-0.5 text-sm text-on-surface-variant">
                Unified workspace for brand identity, subscription, team access, AI brand intelligence, and channel credentials.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {toast ? (
                <p className="inline-flex items-center gap-2 rounded-xl border border-secondary/20 bg-secondary-container px-3 py-1.5 text-sm font-medium text-on-secondary-container">
                  <Icon name="check_circle" size={16} />
                  {toast}
                </p>
              ) : null}
              <nav aria-label="Section navigation" className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-outline-variant/80 bg-surface-container p-1">
                {[
                  ["primary", "Primary & Users", "#section-primary"],
                  ["brand", "Rich Brand Profile", "#ai-brand-intelligence"],
                  ["settings", "My Settings", "#section-settings"],
                ].map(([id, label, href]) => (
                  <a
                    key={id}
                    href={href}
                    className={`rounded-lg px-3 py-1.5 text-xs ${section === id ? "bg-primary text-on-primary" : "text-on-surface-variant hover:bg-surface-lowest hover:text-on-surface"}`}
                    onClick={() => setSection(id)}
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <section id="section-primary" className="flex scroll-mt-20 flex-col gap-6 rounded-xl border border-outline-variant bg-surface-lowest p-4 shadow-sm md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/70 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-fixed text-primary">
                  <Icon name="verified_user" filled size={20} />
                </span>
                <div>
                  <h2 className="font-headline text-lg font-semibold">Primary Workspace & Brand Hub</h2>
                  <p className="text-sm text-on-surface-variant">Primary owner, subscription and upgrades, basic business info, and team access in one place.</p>
                </div>
              </div>
              <span className="rounded-full bg-secondary-container px-2.5 py-1 text-xs text-on-secondary-container">Workspace Active</span>
            </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <section className="flex flex-col gap-5 rounded-xl border border-outline-variant bg-surface-lowest p-4 shadow-sm md:p-6 lg:col-span-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary-fixed bg-primary-fixed text-sm font-semibold text-on-primary-fixed-variant md:h-14 md:w-14">
                    {initials(profile.name)}
                  </span>
                  <div>
                    <h2 className="font-headline text-lg font-semibold">{profile.name}</h2>
                    <p className="text-sm text-on-surface-variant">{profile.email}</p>
                    <span className="mt-1 hidden rounded-full bg-primary-fixed px-2 py-0.5 text-xs text-on-primary-fixed-variant md:inline-flex">
                      Workspace Owner
                    </span>
                  </div>
                </div>
                <button
                  aria-label="Edit Account Profile"
                  className="rounded-lg p-2 text-on-surface-variant hover:bg-surface-low hover:text-primary"
                  type="button"
                  onClick={() => setProfileOpen((open) => !open)}
                >
                  <Icon name="edit" size={18} />
                </button>
              </div>

              {profileOpen ? (
                <form className="flex flex-col gap-3.5 border-t border-outline-variant/60 pt-4" onSubmit={saveProfile}>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Field label="Full Name">
                      <input className={field} defaultValue={profile.name} name="name" type="text" />
                    </Field>
                    <Field label="Work Email">
                      <input className={field} defaultValue={profile.email} name="email" type="email" />
                    </Field>
                    <Field label="Phone">
                      <input className={field} defaultValue={profile.phone} name="phone" type="text" />
                    </Field>
                    <Field label="Website">
                      <input className={field} defaultValue={profile.website} name="website" type="text" />
                    </Field>
                  </div>
                  <Field label="Subscription Plan">
                    <select className={field} defaultValue={profile.plan} name="plan">
                      {Object.keys(PLANS).map((name) => (
                        <option key={name} value={name}>
                          {name} (${PLANS[name].price}/mo)
                        </option>
                      ))}
                    </select>
                  </Field>
                  <div className="flex justify-end gap-2 pt-2">
                    <button className={ghost} type="button" onClick={() => setProfileOpen(false)}>
                      Cancel
                    </button>
                    <button className={solid} type="submit">
                      Save Profile
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-4 border-t border-outline-variant/60 pt-4">
                    <p>
                      <span className="block text-xs text-on-surface-variant">Phone</span>
                      <span className="mt-0.5 block text-sm font-medium">{profile.phone}</span>
                    </p>
                    <p>
                      <span className="block text-xs text-on-surface-variant">Primary Website</span>
                      <span className="mt-0.5 block text-sm font-medium">{profile.website}</span>
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 rounded-xl border border-primary/20 bg-surface-low p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-xs uppercase tracking-wider text-on-surface-variant">
                        <Icon name="workspace_premium" filled />
                        Subscription Type
                      </span>
                      <span className="rounded-full bg-secondary-container px-2.5 py-0.5 text-xs text-on-secondary-container">Active</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <div className="text-base font-semibold">{profile.plan}</div>
                        <div className="mt-0.5 text-sm text-on-surface-variant">{plan.detail}</div>
                      </div>
                      <p className="shrink-0 text-right">
                        <span className="font-mono text-lg font-semibold text-primary">${plan.price}</span>
                        <span className="text-xs text-on-surface-variant">/mo</span>
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 border-t border-outline-variant/60 pt-2.5">
                      <p>
                        <span className="block text-xs text-on-surface-variant">Team Seats</span>
                        <span className="font-mono text-sm font-medium">{seats} used</span>
                      </p>
                      <p>
                        <span className="block text-xs text-on-surface-variant">Renewal Date</span>
                        <span className="font-mono text-sm font-medium">Jan 15, 2027</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </section>

            <section className="flex flex-col gap-5 rounded-xl border border-outline-variant bg-surface-lowest p-4 shadow-sm md:p-6 lg:col-span-7">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2.5 font-headline text-lg font-semibold">
                  <Icon name="settings" size={22} />
                  Basic Information
                </h2>
                <button
                  aria-label="Edit Basic Information"
                  className="rounded-lg p-2 text-on-surface-variant hover:bg-surface-low hover:text-primary"
                  type="button"
                  onClick={() => setBusinessOpen((open) => !open)}
                >
                  <Icon name="edit" size={18} />
                </button>
              </div>

              {businessOpen ? (
                <form className="flex flex-col gap-4" onSubmit={saveBusiness}>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Business Name">
                      <input className={field} defaultValue={business.name} name="name" />
                    </Field>
                    <Field label="Owner Name">
                      <input className={field} defaultValue={business.owner} name="owner" />
                    </Field>
                    <Field label="Category">
                      <input className={field} defaultValue={business.category} name="category" />
                    </Field>
                    <Field label="Identification Type">
                      <select className={field} defaultValue={business.idType} name="idType">
                        {["GST", "EIN", "PAN", "VAT"].map((type) => (
                          <option key={type}>{type}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Identification Number">
                      <input className={`${field} font-mono`} defaultValue={business.idNumber} name="idNumber" />
                    </Field>
                    <Field label="WhatsApp Number">
                      <input className={`${field} font-mono`} defaultValue={business.whatsapp} name="whatsapp" />
                    </Field>
                    <Field label="Business Type">
                      <input className={field} defaultValue={business.type} name="type" />
                    </Field>
                    <Field label="Business Owner">
                      <input className={field} defaultValue={business.ownerLabel} name="ownerLabel" />
                    </Field>
                  </div>
                  <Field label="Core Business Description">
                    <textarea className={field} defaultValue={business.description} name="description" rows={3} />
                  </Field>
                  <div className="flex justify-end gap-2 pt-2">
                    <button className={ghost} type="button" onClick={() => setBusinessOpen(false)}>
                      Cancel
                    </button>
                    <button className={solid} type="submit">
                      Save Changes
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                    <Info label="Business Name" value={business.name} />
                    <Info label="Owner Name" value={business.owner} />
                    <p>
                      <span className="block text-xs text-on-surface-variant">Category</span>
                      <span className="mt-1 inline-block rounded-full border border-outline-variant bg-surface-low px-3 py-0.5 text-xs">
                        {business.category}
                      </span>
                    </p>
                    <Info label="Identification Type" value={business.idType} />
                    <Info label="Identification Number" mono value={business.idNumber} />
                    <Info label="WhatsApp Number" mono value={business.whatsapp} />
                    <Info label="Business Type" value={business.type} />
                  </div>
                  <p>
                    <span className="block text-xs text-on-surface-variant">Core Business Description</span>
                    <span className="mt-1 block text-sm leading-relaxed">{business.description}</span>
                  </p>
                  <div className="grid grid-cols-1 items-center gap-x-8 gap-y-4 border-t border-outline-variant/60 pt-2 sm:grid-cols-2">
                    <p>
                      <span className="mb-1.5 block text-xs text-on-surface-variant">Business Logo</span>
                      <span className="inline-flex items-center rounded-lg border border-outline-variant bg-inverse-surface px-3 py-1.5">
                        <img alt="BranDigiOps" className="h-6 w-auto object-contain" src="/logo.png" />
                      </span>
                    </p>
                    <Info label="Business Owner" value={business.ownerLabel} />
                  </div>
                </div>
              )}
            </section>
          </div>

          <div className="flex flex-col gap-4 border-t border-outline-variant/70 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Icon className="text-primary" name="group" size={20} />
                  <h3 className="text-sm font-semibold">My Users Management</h3>
                  <span className="rounded-full bg-surface-container px-2.5 py-0.5 font-mono text-xs text-on-surface-variant">
                    {users.length} of 10 seats
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-on-surface-variant">
                  Add, modify, or delete team members synced with your subscription seats.
                </p>
              </div>
              <button className={`${solid} inline-flex items-center gap-1.5 py-2`} type="button" onClick={() => setInviteOpen((open) => !open)}>
                <Icon name="person_add" size={16} />
                Add / Invite User
              </button>
            </div>

            {inviteOpen ? (
              <form className="flex flex-col gap-3 rounded-xl border border-primary/25 bg-surface-low p-4" onSubmit={invite}>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-base font-semibold">
                    <Icon name="mail" size={18} />
                    Send Email Invitation
                  </span>
                  <button aria-label="Close invite form" className="rounded-lg p-1 text-on-surface-variant hover:bg-surface-container" type="button" onClick={() => setInviteOpen(false)}>
                    <Icon name="close" size={18} />
                  </button>
                </div>
                <div className="grid grid-cols-1 items-end gap-3 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <Field label="Full Name">
                      <input className={`${field} py-2`} name="name" placeholder="e.g. Priya Sharma" required type="text" />
                    </Field>
                  </div>
                  <div className="md:col-span-4">
                    <Field label="Email ID">
                      <input className={`${field} py-2`} name="email" placeholder="priya@brandigiops.com" required type="email" />
                    </Field>
                  </div>
                  <div className="md:col-span-2">
                    <Field label="Role">
                      <select className={`${field} py-2`} defaultValue="Editor" name="role">
                        <option>Admin</option>
                        <option>Editor</option>
                        <option>Viewer</option>
                      </select>
                    </Field>
                  </div>
                  <div className="md:col-span-2">
                    <button className={`${solid} inline-flex w-full items-center justify-center gap-1.5 py-2`} type="submit">
                      <Icon name="send" size={16} />
                      Send Invite
                    </button>
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant">
                  A verification link will be emailed to the user. Clicking it lets them verify their email and set their own password.
                </p>
              </form>
            ) : null}

            <div className="hidden overflow-x-auto rounded-xl border border-outline-variant md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-low">
                    {["User", "Email ID", "Role", "Verification & Password", "Actions"].map((heading) => (
                      <th
                        className={`px-4 py-3 text-xs uppercase tracking-wider text-on-surface-variant ${heading === "Actions" ? "text-right" : ""}`}
                        key={heading}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/60">
                  {users.map((user) =>
                    editingId === user.id ? (
                      <tr className="bg-surface-low/70" key={user.id}>
                        <td className="px-4 py-3" colSpan={5}>
                          <UserEditor user={user} onCancel={() => setEditingId(null)} onSave={(event) => saveUser(event, user)} />
                        </td>
                      </tr>
                    ) : (
                      <tr className="hover:bg-surface-low/40" key={user.id}>
                        <td className="px-4 py-3.5 text-sm font-medium">{user.name}</td>
                        <td className="px-4 py-3.5 font-mono text-xs text-on-surface-variant">{user.email}</td>
                        <td className="px-4 py-3.5">
                          <RoleBadge role={user.role} />
                        </td>
                        <td className="px-4 py-3.5">
                          <StatusBadge verified={user.verified} />
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <UserActions
                            user={user}
                            onDelete={() => {
                              setUsers((current) => current.filter((item) => item.id !== user.id));
                              setToast(`Removed ${user.name} from workspace`);
                            }}
                            onEdit={() => setEditingId(user.id)}
                            onResend={() => setToast(`Verification & set-password link resent to ${user.email}`)}
                          />
                        </td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-3 md:hidden">
              {users.map((user) =>
                editingId === user.id ? (
                  <form
                    className="flex flex-col gap-2.5 rounded-xl border border-primary/30 bg-surface-low p-3.5"
                    key={user.id}
                    onSubmit={(event) => saveUser(event, user)}
                  >
                    <input className={field} defaultValue={user.name} name="name" />
                    <input className={field} defaultValue={user.email} name="email" type="email" />
                    <div className="flex items-center justify-between gap-2">
                      {user.role === "Owner" ? (
                        <RoleBadge role="Owner" />
                      ) : (
                        <select className={field} defaultValue={user.role} name="role">
                          <option>Admin</option>
                          <option>Editor</option>
                          <option>Viewer</option>
                        </select>
                      )}
                      <div className="flex gap-1.5">
                        <button className={`${solid} px-3 py-1 text-xs`} type="submit">
                          Save
                        </button>
                        <button className={`${ghost} px-3 py-1 text-xs`} type="button" onClick={() => setEditingId(null)}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </form>
                ) : (
                  <div className="flex flex-col gap-2 rounded-xl border border-outline-variant bg-surface p-3.5" key={user.id}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium">{user.name}</p>
                        <p className="font-mono text-xs text-on-surface-variant">{user.email}</p>
                      </div>
                      <RoleBadge role={user.role} />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <StatusBadge verified={user.verified} />
                      <UserActions
                        user={user}
                        onDelete={() => {
                          setUsers((current) => current.filter((item) => item.id !== user.id));
                          setToast(`Removed ${user.name} from workspace`);
                        }}
                        onEdit={() => setEditingId(user.id)}
                        onResend={() => setToast(`Verification & set-password link resent to ${user.email}`)}
                      />
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
          </section>

          <BrandProfile onSaved={(name) => setToast(`${name} saved`)} />
          <SettingsPanel onSaved={setToast} />
        </main>
        <AgentTrace />
        </div>
      </div>

      <nav aria-label="Mobile Primary Navigation" className="fixed bottom-0 left-0 right-0 z-20 grid grid-cols-5 gap-1 border-t border-outline-variant bg-surface-lowest px-2 py-1.5 md:hidden">
        {MOBILE_NAV.map((item) => (
          <span className="flex flex-col items-center justify-center rounded-xl py-1.5 text-on-surface-variant" key={item.label}>
            <Icon name={item.icon} />
            <span className="mt-0.5 text-[10px] leading-tight">{item.label}</span>
          </span>
        ))}
      </nav>
    </div>
  );
}

function Info({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <p>
      <span className="block text-xs text-on-surface-variant">{label}</span>
      <span className={`mt-0.5 block font-medium ${mono ? "font-mono text-sm font-normal" : "text-sm"}`}>{value}</span>
    </p>
  );
}

function RoleBadge({ role }: { role: string }) {
  const owner = role === "Owner";
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs ${owner ? "bg-primary-fixed text-on-primary-fixed-variant" : "bg-surface-container text-on-surface"}`}>
      {role}
    </span>
  );
}

function StatusBadge({ verified }: { verified: boolean }) {
  return verified ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-secondary-container px-2.5 py-0.5 text-xs text-on-secondary-container">
      <Icon name="verified_user" size={14} />
      Verified • Password Set
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-tertiary-fixed px-2.5 py-0.5 text-xs text-on-tertiary-fixed-variant">
      <Icon name="schedule" size={14} />
      Pending Verification
    </span>
  );
}

function UserActions({
  user,
  onEdit,
  onDelete,
  onResend,
}: {
  user: User;
  onEdit: () => void;
  onDelete: () => void;
  onResend: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1">
      {user.verified ? null : (
        <button className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-primary hover:bg-primary-fixed/50" type="button" onClick={onResend}>
          <Icon name="mark_email_read" size={15} />
          Resend
        </button>
      )}
      <button aria-label={`Edit ${user.name}`} className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-low hover:text-primary" type="button" onClick={onEdit}>
        <Icon name="edit" size={18} />
      </button>
      {user.role === "Owner" ? null : (
        <button aria-label={`Remove ${user.name}`} className="rounded-lg p-1.5 text-on-surface-variant hover:bg-error-container/60 hover:text-error" type="button" onClick={onDelete}>
          <Icon name="delete" size={18} />
        </button>
      )}
    </span>
  );
}

function UserEditor({ user, onSave, onCancel }: { user: User; onSave: (event: FormEvent<HTMLFormElement>) => void; onCancel: () => void }) {
  return (
    <form className="grid grid-cols-12 items-center gap-3" onSubmit={onSave}>
      <input className={`${field} col-span-3`} defaultValue={user.name} name="name" />
      <input className={`${field} col-span-3`} defaultValue={user.email} name="email" type="email" />
      <div className="col-span-2">
        {user.role === "Owner" ? (
          <RoleBadge role="Owner" />
        ) : (
          <select className={field} defaultValue={user.role} name="role">
            <option>Admin</option>
            <option>Editor</option>
            <option>Viewer</option>
          </select>
        )}
      </div>
      <span className="col-span-2 text-xs text-on-surface-variant">{user.verified ? "Verified • Password Set" : "Pending Verification"}</span>
      <span className="col-span-2 flex justify-end gap-1.5">
        <button className={`${solid} inline-flex items-center gap-1 px-2.5 py-1 text-xs`} type="submit">
          <Icon name="check" size={15} />
          Save
        </button>
        <button className={`${ghost} px-2.5 py-1 text-xs`} type="button" onClick={onCancel}>
          Cancel
        </button>
      </span>
    </form>
  );
}
