"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/auth-shell";

// dover-gain-efficient: sample brand cards until a profile API exists

const input = "w-full rounded-lg border border-outline-variant bg-surface px-2.5 py-1.5 text-sm text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary";
const editBtn = "inline-flex items-center gap-1 rounded border border-outline-variant bg-surface-lowest px-2.5 py-1 font-mono text-xs text-primary hover:border-primary";
const GOALS = ["Pipeline & CAC", "Attribution & ROI", "Conversion scale", "SEO & retention"];
const COLORS = ["#630ED4", "#130D26", "#006C4A"];

function splitTags(value: string) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

function Card({
  title,
  icon,
  span,
  editing,
  onToggle,
  children,
}: {
  title: string;
  icon: string;
  span: string;
  editing: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={`${span} flex flex-col gap-2.5 rounded-xl border border-outline-variant/80 bg-surface-low p-4`}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <Icon name={icon} className="text-primary" size={18} />
          {title}
        </h3>
        {editing ? null : (
          <button className={editBtn} type="button" onClick={onToggle}>
            <Icon name="edit" size={13} />
            Edit
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

function Actions({ onCancel }: { onCancel: () => void }) {
  return (
    <div className="flex justify-end gap-2">
      <button className="rounded-lg border border-outline-variant bg-surface px-2.5 py-1 text-xs" type="button" onClick={onCancel}>
        Cancel
      </button>
      <button className="rounded-lg bg-primary px-3 py-1 text-xs text-on-primary" type="submit">
        Save
      </button>
    </div>
  );
}

export function BrandProfile({ onSaved }: { onSaved: (section: string) => void }) {
  const [open, setOpen] = useState("");
  const [address, setAddress] = useState("Old Madras Road, Vijnapura, Bengaluru, Karnataka • PIN 560016");
  const [gmb, setGmb] = useState("ID: ChIJ98xBrandOps");
  const [hours, setHours] = useState("Mon–Sat, 9:30–6:30");
  const [services, setServices] = useState("Digital Transformation, Social Media, Content Marketing, Automation, SEO, Paid Ads");
  const [uvp, setUvp] = useState("AI-powered full-funnel growth operations unifying SEO, content, paid ads, and attribution.");
  const [competitors, setCompetitors] = useState("WebFX, SmartSites, Disruptive Adv, Ignite Visibility, Thrive");
  const [seoNote, setSeoNote] = useState("18 tracked keywords • WatchDog active");
  const [voice, setVoice] = useState("Confident B2B • Plus Jakarta + Space Grotesk");
  const [socials, setSocials] = useState("LinkedIn, Instagram, YouTube, X");
  const [personas, setPersonas] = useState(["SaaS Founders", "VP Marketing", "Growth Leads", "Tech Scale-ups"]);

  function save(event: FormEvent<HTMLFormElement>, title: string, apply: (data: FormData) => void) {
    event.preventDefault();
    apply(new FormData(event.currentTarget));
    setOpen("");
    onSaved(title);
  }

  return (
    <section id="ai-brand-intelligence" className="flex scroll-mt-20 flex-col gap-5 rounded-xl border border-outline-variant bg-surface-lowest p-4 shadow-sm md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-fixed text-primary">
            <Icon name="auto_awesome" className="icon-filled" size={20} />
          </span>
          <div>
            <h2 className="font-headline text-lg font-semibold">Rich Brand Profile</h2>
            <p className="mt-0.5 text-sm text-on-surface-variant">
              Extracted from <span className="font-mono text-xs text-on-surface">brandigiops.com</span>. Edit a card, or rescan the site.
            </p>
          </div>
        </div>
        <Link href="/profile-setup" className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-on-primary hover:bg-primary-container">
          <Icon name="refresh" size={18} />
          Rescan All Sections
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card title="Address & GMB" icon="location_on" span="lg:col-span-6" editing={open === "address"} onToggle={() => setOpen("address")}>
          {open === "address" ? (
            <form className="flex flex-col gap-2.5" onSubmit={(event) => save(event, "Address & GMB", (data) => {
              setAddress(String(data.get("address") ?? ""));
              setGmb(String(data.get("gmb") ?? ""));
              setHours(String(data.get("hours") ?? ""));
            })}>
              <input className={input} name="address" defaultValue={address} />
              <div className="grid grid-cols-2 gap-2">
                <input className={`${input} font-mono text-xs`} name="gmb" defaultValue={gmb} />
                <input className={input} name="hours" defaultValue={hours} />
              </div>
              <Actions onCancel={() => setOpen("")} />
            </form>
          ) : (
            <div className="flex flex-col gap-2">
              <p className="text-sm">{address}</p>
              <div className="flex items-center justify-between gap-2 border-t border-outline-variant/60 pt-2">
                <span className="font-mono text-xs text-on-surface-variant">{gmb}</span>
                <span className="text-xs">{hours}</span>
              </div>
            </div>
          )}
        </Card>

        <Card title="Services & UVP" icon="work_outline" span="lg:col-span-6" editing={open === "services"} onToggle={() => setOpen("services")}>
          {open === "services" ? (
            <form className="flex flex-col gap-2.5" onSubmit={(event) => save(event, "Services & UVP", (data) => {
              setServices(String(data.get("services") ?? ""));
              setUvp(String(data.get("uvp") ?? ""));
            })}>
              <input className={input} name="services" defaultValue={services} />
              <textarea className={input} name="uvp" rows={2} defaultValue={uvp} />
              <Actions onCancel={() => setOpen("")} />
            </form>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap gap-1.5">
                {splitTags(services).map((item) => (
                  <span key={item} className="rounded-md border border-outline-variant bg-surface-lowest px-2 py-0.5 text-xs">{item}</span>
                ))}
              </div>
              <p className="border-t border-outline-variant/60 pt-1.5 text-sm text-on-surface-variant">{uvp}</p>
            </div>
          )}
        </Card>

        <Card title="Competitors & SEO" icon="radar" span="lg:col-span-4" editing={open === "seo"} onToggle={() => setOpen("seo")}>
          {open === "seo" ? (
            <form className="flex flex-col gap-2.5" onSubmit={(event) => save(event, "Competitors & SEO", (data) => {
              setCompetitors(String(data.get("competitors") ?? ""));
              setSeoNote(String(data.get("note") ?? ""));
            })}>
              <input className={input} name="competitors" defaultValue={competitors} />
              <input className={input} name="note" defaultValue={seoNote} />
              <Actions onCancel={() => setOpen("")} />
            </form>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap gap-1.5">
                {splitTags(competitors).map((item) => (
                  <span key={item} className="rounded-full border border-outline-variant bg-surface-lowest px-2 py-0.5 text-xs">{item}</span>
                ))}
              </div>
              <p className="border-t border-outline-variant/60 pt-1.5 text-xs text-on-surface-variant">{seoNote}</p>
            </div>
          )}
        </Card>

        <Card title="Brand DNA & Social" icon="palette" span="lg:col-span-4" editing={open === "dna"} onToggle={() => setOpen("dna")}>
          {open === "dna" ? (
            <form className="flex flex-col gap-2.5" onSubmit={(event) => save(event, "Brand DNA & Social", (data) => {
              setVoice(String(data.get("voice") ?? ""));
              setSocials(String(data.get("socials") ?? ""));
            })}>
              <input className={input} name="voice" defaultValue={voice} />
              <input className={input} name="socials" defaultValue={socials} />
              <Actions onCancel={() => setOpen("")} />
            </form>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm">{voice}</span>
                <span className="flex shrink-0 gap-1">
                  {COLORS.map((color) => (
                    <span key={color} className="h-3.5 w-3.5 rounded border border-outline-variant" style={{ backgroundColor: color }} />
                  ))}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 border-t border-outline-variant/60 pt-1.5">
                {splitTags(socials).map((item) => (
                  <span key={item} className="rounded-md border border-outline-variant bg-surface-lowest px-2 py-0.5 font-mono text-xs">{item}</span>
                ))}
              </div>
            </div>
          )}
        </Card>

        <Card title="Customer Persona" icon="groups" span="lg:col-span-4" editing={open === "persona"} onToggle={() => setOpen("persona")}>
          {open === "persona" ? (
            <form className="flex flex-col gap-2" onSubmit={(event) => save(event, "Customer Persona", (data) => {
              setPersonas([0, 1, 2, 3].map((index) => String(data.get(`p${index}`) ?? "")));
            })}>
              <div className="grid grid-cols-2 gap-2">
                {personas.map((name, index) => (
                  <input key={GOALS[index]} className={input} name={`p${index}`} defaultValue={name} />
                ))}
              </div>
              <Actions onCancel={() => setOpen("")} />
            </form>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {personas.map((name, index) => (
                <div key={GOALS[index]} className="rounded-lg border border-outline-variant/70 bg-surface-lowest p-2">
                  <span className="block text-xs text-primary">{name}</span>
                  <span className="text-xs text-on-surface-variant">{GOALS[index]}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}
