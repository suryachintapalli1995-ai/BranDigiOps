"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "@/components/auth-shell";
import { finishProfile, skipProfile } from "@/lib/account-actions";
import { inputClass, labelClass, primaryButtonClass } from "@/lib/ui";

// dover-gain-efficient: sample cards play back on a timer; replace the list when a scrape API exists

const TITLES = [
  "Basic Information",
  "Business Address",
  "Website & Technical Info",
  "Business Overview",
  "Services / Products / Features",
  "Pain Keywords",
  "My Top 5 Competitors",
  "Social Media Presence",
  "Google My Business",
  "SEO Keywords & WatchDog",
  "Visual DNA & Voice DNA",
  "Customer Persona",
];

const box = "rounded-lg border border-border-subtle bg-surface p-2";
const chip = "rounded-full border bg-surface px-2 py-1 font-label text-label-sm";

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <span className="block font-label text-label-sm text-text-secondary">{label}</span>
      {children}
    </div>
  );
}

function Value({ children }: { children: ReactNode }) {
  return <span className="font-body text-body-sm font-medium text-text-primary">{children}</span>;
}

function Chips({ items, className }: { items: string[]; className: string }) {
  return (
    <div className="flex flex-wrap gap-1">
      {items.map((item) => (
        <span key={item} className={className}>
          {item}
        </span>
      ))}
    </div>
  );
}

function SectionBody({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Meta label="Business Name"><Value>BranDigiOps Marketing</Value></Meta>
            <Meta label="Owner Name"><Value>Satish Asapu</Value></Meta>
            <Meta label="Category">
              <span className="mt-0.5 inline-block rounded-full border border-border bg-surface px-2 py-0.5 font-label text-label-sm">Digital marketing services</span>
            </Meta>
            <Meta label="Identification Type"><Value>GST</Value></Meta>
            <Meta label="Identification Number"><Value>29AGTPK1561B1ZC</Value></Meta>
            <Meta label="WhatsApp Number"><Value>9902217765</Value></Meta>
          </div>
          <div className="border-t border-border-subtle pt-1">
            <Meta label="Core Business Description">
              <p className="mt-0.5 font-body text-body-sm leading-relaxed">
                BranDigiOps Marketing is a digital marketing company offering AI-powered marketing solutions to help businesses grow online. We specialize in SEO, social media marketing, content marketing, paid advertising, lead generation, and digital strategy.
              </p>
            </Meta>
          </div>
          <div className="grid grid-cols-3 items-center gap-2 border-t border-border-subtle pt-1">
            <Meta label="Business Type"><Value>Global Startup</Value></Meta>
            <Meta label="Business Logo">
              <span className="mt-1 inline-flex items-center rounded-md border border-border bg-brand-header px-2 py-1">
                <img src="/logo.png" alt="BranDigiOps" className="h-4 w-auto object-contain" />
              </span>
            </Meta>
            <Meta label="Business Owner"><span className="font-body text-body-sm text-text-secondary">N/A</span></Meta>
          </div>
        </>
      );
    case 1:
      return (
        <div className="flex flex-col gap-2">
          <Meta label="Registered Office Address">
            <span className="block font-headline text-title-lg">Old Madras Road, Vijnapura</span>
            <span className="mt-0.5 block font-body text-body-sm text-text-secondary">Bengaluru, Karnataka, India</span>
          </Meta>
          <div className="grid grid-cols-3 gap-2 border-t border-border-subtle pt-2">
            {[["City", "Bengaluru"], ["State", "Karnataka"], ["PIN Code", "560016"]].map(([label, value]) => (
              <div key={label} className={box}>
                <Meta label={label}><Value>{value}</Value></Meta>
              </div>
            ))}
          </div>
        </div>
      );
    case 2:
      return (
        <div className="flex flex-col gap-2">
          <div className={`${box} flex items-center justify-between gap-2`}>
            <Meta label="Primary Website">
              <span className="font-body text-body-md font-semibold text-primary">https://brandigiops.com/</span>
            </Meta>
            <span className="rounded-full bg-secondary/15 px-2 py-0.5 font-label text-label-sm text-secondary">Verified</span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className={`${box} flex flex-col gap-1`}>
              <span className="font-label text-label-sm text-text-secondary">Hosting Credentials</span>
              <span className="font-body text-body-sm">ID: <span className="text-text-secondary">N/A</span></span>
              <span className="font-body text-body-sm">Password: <span className="text-text-secondary">••••••••</span></span>
            </div>
            <div className={`${box} flex flex-col gap-1`}>
              <span className="font-label text-label-sm text-text-secondary">CMS Details</span>
              <span className="font-body text-body-sm">Type: <span className="font-medium">wordpress</span></span>
              <span className="font-body text-body-sm">Login ID: <span className="font-medium">admin</span> • Password: ••••••••</span>
            </div>
          </div>
        </div>
      );
    case 3:
      return (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <Meta label="Foundation Date"><Value>N/A</Value></Meta>
            <span className="rounded-full border border-border bg-surface px-2 py-0.5 font-label text-label-sm text-text-secondary">Media: 0 Video • 0 Tech • 0 Team</span>
          </div>
          <div className={box}>
            <Meta label="Mission & Vision">
              <p className="mt-0.5 font-body text-body-sm leading-relaxed">Most SMBs don&apos;t run one marketing system — they run six disconnected ones. BranDigiOps brings strategy, content, campaigns, analytics, and lead capture into one intelligence layer that understands your revenue model and acts on it.</p>
            </Meta>
          </div>
          <div className={box}>
            <Meta label="Unique Aspects">
              <p className="mt-0.5 font-body text-body-sm leading-relaxed">BranDigiOps exists to give Indian SMBs the same calibre of growth intelligence that enterprise teams pay lakhs for — priced for how real businesses run.</p>
            </Meta>
          </div>
        </div>
      );
    case 4:
      return (
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-sm text-text-secondary">7 Extracted Offerings</span>
          <Chips className={`${chip} border-border text-text-primary`} items={["Digital Transformation Solutions", "End-to-End Platform Capabilities", "brandigiops", "End-to-End Marketing Services", "Social Media Marketing (SMM)", "Content Marketing Strategy", "Marketing Automation Services"]} />
        </div>
      );
    case 5:
      return (
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-sm text-text-secondary">10 High-Intent Customer Pain Signals</span>
          <Chips className={`${chip} border-primary/30 text-primary`} items={["struggling with digital transformation", "frustrated with ineffective marketing strategies", "worried about social media engagement", "need better content marketing results", "confused about marketing automation tools", "launching a startup in bengaluru", "expanding business need digital solutions", "rebranding requires new marketing strategy", "digital marketing vs traditional marketing", "social media marketing agencies in bengaluru"]} />
        </div>
      );
    case 6:
      return (
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-sm text-text-secondary">Detected Competitor Domains</span>
          <div className="flex flex-col gap-1">
            {["https://www.webfx.com/", "https://smartsites.com"].map((url) => (
              <div key={url} className={`${box} flex items-center justify-between gap-1`}>
                <span className="flex min-w-0 items-center gap-1">
                  <Icon name="language" size={16} className="shrink-0 text-primary" />
                  <span className="truncate font-body text-body-sm font-medium text-primary">{url}</span>
                </span>
                <span className="shrink-0 font-label text-label-sm text-secondary">Tracked</span>
              </div>
            ))}
          </div>
          <span className="font-label text-label-sm text-text-secondary">2 of 5 competitor slots populated from website scan.</span>
        </div>
      );
    case 7:
      return (
        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          {[
            ["Instagram", "instagram.com/brandigiops.marketing/", "Business ID: 17841440268685763 • Access: Granted"],
            ["YouTube", "@BranDigiOpsMarketing", "Connected • ID: UCJPR7_gW8p_QN48PLNfWqh"],
            ["LinkedIn", "Satish Asapu / madhuri naidu", "Connected • Access: Granted"],
            ["Facebook", "facebook.com/BrandigiopsMarketing/", "Page ID: 1066734963191069 • Access: Granted"],
            ["X (Twitter)", "https://x.com/brandigiops", "Status: Active"],
            ["Google Ads", "Account ID: 2501331933", "WhatsApp (Engage): Not Connected"],
          ].map(([net, handle, meta]) => (
            <div key={net} className="flex flex-col gap-0.5 rounded-lg border border-border-subtle bg-surface px-2 py-1">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm font-semibold">{net}</span>
                <span className="font-label text-label-sm text-secondary">Detected</span>
              </div>
              <span className="truncate font-body text-body-sm text-primary">{handle}</span>
              <span className="truncate font-label text-label-sm text-text-secondary">{meta}</span>
            </div>
          ))}
        </div>
      );
    case 8:
      return (
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <div className={box}><Meta label="Location Name"><span className="font-body text-body-sm font-semibold">India</span></Meta></div>
            <div className={box}>
              <Meta label="Access">
                <span className="mt-0.5 inline-block rounded-full bg-secondary/15 px-2 py-0.5 font-label text-label-sm text-secondary">Granted</span>
              </Meta>
            </div>
            <div className={box}><Meta label="Business ID"><Value>8740990601015432867</Value></Meta></div>
            <div className={box}><Meta label="Place ID"><Value>ChIJ6TSxTxARrjsR2Cq6oyhc6Uc</Value></Meta></div>
          </div>
          <div className={box}>
            <Meta label="Service Hours">
              <span className="mt-0.5 block font-body text-body-sm">Mon–Fri: 09:00 - 18:00 • Sat–Sun: 00:00 - 00:00</span>
            </Meta>
          </div>
        </div>
      );
    case 9:
      return (
        <div className="flex flex-col gap-1">
          <Meta label="Seed Keywords">
            <Chips className="rounded-full border border-border-subtle bg-surface px-2 py-0.5 font-label text-label-sm" items={["digital marketing services", "growth marketing agency", "digital operations services", "digital strategy consulting", "marketing automation tools", "lead management systems", "B2B digital marketing agency", "Google Ads management", "CRM automation services", "business growth marketing"]} />
          </Meta>
          <div className="border-t border-border-subtle pt-1">
            <Meta label="Main Service Keywords">
              <Chips className={`${chip} border-border py-0.5 text-text-primary`} items={["full-service marketing agency", "performance marketing agency", "social media management services", "brand engagement services", "Instagram marketing services", "AI-powered marketing automation"]} />
            </Meta>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-1 border-t border-border-subtle pt-1">
            <span className="font-label text-label-sm text-text-secondary">WatchDog: Frequency <strong className="text-text-primary">All Time</strong> • Regions <strong className="text-text-primary">Worldwide</strong></span>
            <span className="rounded-full bg-secondary/15 px-2 py-0.5 font-label text-label-sm text-secondary">10 WatchDog Keywords</span>
          </div>
        </div>
      );
    case 10:
      return (
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <div className={box}>
              <span className="mb-1 block font-label text-label-sm text-text-secondary">Scraped CSS Palette</span>
              <div className="flex items-center gap-1">
                {["#630ED4", "#130D26", "#006C4A", "#FDF7FF"].map((color) => (
                  <span key={color} title={color} className="h-6 w-6 rounded-md border border-border" style={{ backgroundColor: color }} />
                ))}
              </div>
            </div>
            <div className={box}>
              <Meta label="Detected Typography"><span className="mt-0.5 block font-body text-body-sm font-medium">Space Grotesk + Plus Jakarta</span></Meta>
            </div>
          </div>
          <div className={box}>
            <Meta label="Brand Voice Tone"><span className="font-body text-body-sm">Confident B2B • Data-backed, plain-spoken, growth-focused</span></Meta>
          </div>
        </div>
      );
    default:
      return (
        <div className="grid grid-cols-2 gap-2">
          {[
            ["Segment 01", "SaaS Founders & CEOs", "Pipeline velocity & CAC"],
            ["Segment 02", "VP Marketing / CMO", "Multi-channel attribution"],
            ["Segment 03", "Growth & Demand Leads", "Paid + organic scale"],
            ["Segment 04", "D2C & Tech Scale-ups", "Automated SEO authority"],
          ].map(([segment, role, goal]) => (
            <div key={segment} className={box}>
              <span className="block font-label text-label-sm text-primary">{segment}</span>
              <span className="block font-body text-body-sm font-semibold">{role}</span>
              <span className="block font-label text-label-sm text-text-secondary">{goal}</span>
            </div>
          ))}
        </div>
      );
  }
}

function Spinner() {
  return (
    <svg className="loader-spin h-4 w-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <circle cx="12" cy="12" r="9" className="opacity-25" />
      <path d="M21 12a9 9 0 0 0-9-9" strokeLinecap="round" />
    </svg>
  );
}

export function ProfileSetup({ website }: { website: string }) {
  const [url, setUrl] = useState(website);
  const [scanning, setScanning] = useState(false);
  const [done, setDone] = useState(0);
  const [picked, setPicked] = useState(0);

  useEffect(() => {
    if (!scanning || done >= TITLES.length) return;
    const timer = window.setTimeout(() => {
      setDone((count) => count + 1);
      setPicked((current) => (done === 0 || current >= done - 1 ? done : current));
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [scanning, done]);

  if (!scanning) {
    return (
      <main className="flex flex-1 items-center justify-center p-4 md:p-6">
        <section className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-border bg-surface p-4 shadow-sm md:gap-6 md:p-8">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-surface-container px-2 py-1 font-label text-label-sm text-primary">
              <Icon name="auto_awesome" size={16} />
              First-Time Profile Setup
            </span>
            <h1 className="mt-2 font-headline text-headline-md text-balance text-text-primary">Set up your Brand Profile</h1>
            <p className="mt-1 font-body text-body-sm text-pretty text-text-secondary">
              Enter your company website and our AI will extract your business profile, competitors, SEO keywords, social channels, and customer persona.
            </p>
          </div>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setScanning(true);
            }}
          >
            <label className="flex flex-col gap-1">
              <span className={labelClass}>Company Website URL</span>
              <span className="relative flex items-center">
                <Icon name="language" className="pointer-events-none absolute left-3 text-text-secondary" />
                <input
                  className={inputClass}
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  placeholder="https://yourcompany.com"
                  type="url"
                  required
                />
              </span>
            </label>
            <button type="submit" className={primaryButtonClass}>
              <Icon name="auto_awesome" />
              Analyze Website & Create Profile
            </button>
          </form>
          <form action={skipProfile}>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-lg border border-border px-4 py-2 font-label text-body-sm font-medium text-text-secondary hover:bg-surface-container hover:text-text-primary"
            >
              Skip for now
            </button>
          </form>
          <p className="border-t border-border-subtle pt-4 text-center font-label text-label-sm text-text-secondary">
            You can edit any extracted field later in My Profile.
          </p>
        </section>
      </main>
    );
  }

  const shownIndex = done === 0 ? -1 : Math.min(picked, done - 1);
  const nextTitle = TITLES[done];

  function move(delta: number) {
    setPicked((current) => {
      const max = done - 1;
      if (max < 0) return 0;
      return Math.min(max, Math.max(0, current + delta));
    });
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 p-4 md:h-[calc(100dvh-3.5rem)] md:gap-3 md:overflow-hidden md:p-4">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-headline text-headline-sm text-text-primary">Generating your Brand Profile</h1>
          <p className="font-body text-body-sm text-text-secondary">
            Live extraction from <span className="text-text-primary">{url}</span> — watch your profile assemble in real time.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-3 py-1.5 font-label text-body-sm"
            onClick={() => {
              setDone(0);
              setPicked(0);
            }}
          >
            <Icon name="refresh" size={16} />
            Replay Scan
          </button>
          {done >= TITLES.length ? (
            <form action={finishProfile}>
              <button type="submit" className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 font-label text-body-sm text-on-primary hover:bg-primary-hover">
                Open My Profile
                <Icon name="arrow_forward" size={16} />
              </button>
            </form>
          ) : null}
        </div>
      </div>
      <div className="grid items-start gap-4 md:min-h-0 md:flex-1 md:grid-rows-2 md:gap-3 md:overflow-hidden lg:grid-cols-12 lg:grid-rows-1">
        <section className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-4 shadow-sm md:min-h-0 md:overflow-hidden lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="font-headline text-title-lg">Extraction Queue</span>
            <span className="rounded-full bg-surface-container px-2 py-0.5 font-label text-label-sm text-primary">
              {done} / {TITLES.length}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-surface-container">
            <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${(done / TITLES.length) * 100}%` }} />
          </div>
          <ol className="flex flex-col gap-1 overflow-y-auto pt-1 md:min-h-0 md:flex-1">
            {TITLES.map((title, index) => {
              const state = index < done ? "done" : index === done ? "active" : "wait";
              return (
                <li key={title}>
                  <button
                    type="button"
                    disabled={index >= done}
                    onClick={() => setPicked(index)}
                    className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm disabled:cursor-default ${picked === index && index < done ? "bg-surface-container" : ""}`}
                  >
                    {state === "active" ? (
                      <Spinner />
                    ) : (
                      <Icon name={state === "done" ? "check_circle" : "schedule"} size={16} className={state === "done" ? "text-secondary" : "text-text-secondary"} />
                    )}
                    <span className={state === "wait" ? "text-text-secondary" : "text-text-primary"}>{title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
        <section className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 shadow-sm md:min-h-0 md:overflow-hidden lg:col-span-7">
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
            <span className="flex items-center gap-2 font-headline text-title-lg">
              <Icon name="preview" className="text-primary" />
              Live Profile Preview
            </span>
            <span className="inline-flex items-center gap-1 border-l border-border-subtle pl-2">
              <button
                type="button"
                aria-label="Previous scanned card"
                disabled={shownIndex <= 0}
                onClick={() => move(-1)}
                className="inline-flex items-center rounded-md border border-border bg-surface px-1.5 py-1 text-text-primary hover:bg-surface-container disabled:pointer-events-none disabled:opacity-40"
              >
                <Icon name="chevron_left" size={18} />
              </button>
              <span className="min-w-10 px-1 text-center font-label text-label-sm tabular-nums text-text-secondary">
                {done === 0 ? "0 / 0" : `${shownIndex + 1} / ${done}`}
              </span>
              <button
                type="button"
                aria-label="Next scanned card"
                disabled={shownIndex < 0 || shownIndex >= done - 1}
                onClick={() => move(1)}
                className="inline-flex items-center rounded-md border border-border bg-surface px-1.5 py-1 text-text-primary hover:bg-surface-container disabled:pointer-events-none disabled:opacity-40"
              >
                <Icon name="chevron_right" size={18} />
              </button>
            </span>
          </div>
          <div className="md:min-h-0 md:flex-1 md:overflow-y-auto">
          {shownIndex < 0 ? (
            <p className="rounded-lg border border-dashed border-border-subtle p-6 text-center font-body text-body-sm text-text-secondary">Scanning first profile section...</p>
          ) : (
            <article key={shownIndex} className="card-in flex flex-col gap-4 rounded-lg border border-primary/40 bg-surface-dim p-4">
              <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-1">
                <div className="flex items-center gap-1">
                  <Icon name="check_circle" size={18} className="icon-filled text-secondary" />
                  <h2 className="font-headline text-title-lg">{TITLES[shownIndex]}</h2>
                </div>
                <span className="rounded-full border border-border bg-surface px-2 py-0.5 font-label text-label-sm text-primary">Section {shownIndex + 1} of 12</span>
              </div>
              <div className="flex flex-col gap-2">
                <SectionBody index={shownIndex} />
              </div>
            </article>
          )}
          </div>
          {nextTitle ? (
            <div className="flex shrink-0 items-center justify-between rounded-lg border border-primary/40 bg-surface-container p-3">
              <p>
                <span className="block font-label text-label-sm text-primary">Extracting Next</span>
                <span className="text-sm">{nextTitle}</span>
              </p>
              <Spinner />
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
