import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/auth-shell";

const chip = "rounded-lg border border-outline-variant bg-surface-lowest px-2.5 py-1 text-xs";

export function BrandProfile({ onEdit }: { onEdit: (section: string) => void }) {
  return (
    <section className="flex flex-col gap-5 rounded-xl border border-outline-variant bg-surface-lowest p-4 shadow-sm md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Icon name="auto_awesome" className="text-primary" size={22} />
            <h2 className="font-headline text-lg font-semibold">Rich Brand Profile</h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary-container px-2.5 py-0.5 text-xs text-on-secondary-container">
              <Icon name="check_circle" size={14} />
              5 Agent Tasks Complete
            </span>
          </div>
          <p className="mt-1 text-sm text-on-surface-variant">
            Assembled from publicly scrapable brand assets on <span className="font-mono text-xs text-on-surface">brandigiops.com</span>
          </p>
          <p className="mt-2 flex flex-wrap gap-3 font-mono text-xs text-on-surface-variant">
            <span>Last Scanned: Dec 11, 2026 • 4:42 PM</span>
            <span>Last Edited: Dec 11, 2026 • 4:50 PM</span>
          </p>
        </div>
        <Link
          href="/profile-setup"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-outline-variant bg-surface px-3.5 py-2 text-sm font-medium hover:bg-surface-low"
        >
          <Icon name="refresh" className="text-primary" size={18} />
          Rescan All Tasks
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card title="Address & Google My Business" icon="location_on" span="lg:col-span-5" badge="Task 01 • Identity & GMB Agent" source="Schema.org + GMB" onEdit={onEdit}>
          <Field label="Registered Location" value="Old Madras Road, Vijnapura, Bengaluru, Karnataka • PIN 560016" />
          <div className="grid grid-cols-2 gap-3 border-t border-outline-variant/60 pt-2">
            <Field label="GMB Place ID" value="ChIJ98xBrandOps" mono />
            <Field label="Business Hours" value="Mon–Sat, 9:30 AM–6:30 PM" />
          </div>
        </Card>
        <Card title="Services & Value Proposition" icon="work_outline" span="lg:col-span-7" badge="Task 02 • Offerings & UVP Agent" source="/services + Hero DOM" onEdit={onEdit}>
          <div className="flex flex-wrap gap-1.5">
            {["Digital Transformation", "Social Media Marketing", "Content Marketing", "Marketing Automation", "SEO", "Paid Ads", "Lead Generation"].map((item) => (
              <span key={item} className={chip}>{item}</span>
            ))}
          </div>
          <Field label="Unique Value Proposition" value="AI-powered full-funnel growth operations that unify SEO, content, paid acquisition, and attribution into measurable pipeline velocity." />
        </Card>
        <Card title="Competitors & SEO Keywords" icon="radar" span="lg:col-span-6" badge="Task 03 • Market & SERP Agent" source="Public SERPs + Meta" onEdit={onEdit}>
          <div className="flex flex-wrap gap-1.5">
            {["WebFX", "SmartSites", "Disruptive Advertising", "Ignite Visibility", "Thrive"].map((item) => (
              <span key={item} className="rounded-full border border-outline-variant bg-surface-lowest px-2.5 py-1 text-xs">{item}</span>
            ))}
          </div>
          <Field label="Primary SEO Keywords" value="AI marketing ops, B2B lead generation, growth intelligence, SEO automation" />
        </Card>
        <Card title="Brand DNA & Social Channels" icon="palette" span="lg:col-span-6" badge="Task 04 • Brand DNA & Social Agent" source="CSS, OG & Socials" onEdit={onEdit}>
          <Field label="Voice & Detected Fonts" value="Confident B2B • Plus Jakarta + Space Grotesk" />
          <div className="flex gap-2" aria-label="Scraped CSS palette">
            {["#630ED4", "#130D26", "#006C4A", "#FDF7FF"].map((color) => (
              <span key={color} title={color} className="h-5 w-5 rounded-md border border-outline-variant" style={{ backgroundColor: color }} />
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {["LinkedIn /brandigiops", "Instagram @brandigiops", "YouTube @brandigiops", "X @brandigiops"].map((item) => (
              <span key={item} className={`${chip} font-mono`}>{item}</span>
            ))}
          </div>
        </Card>
        <Card title="Customer Persona & Public Proof" icon="groups" span="lg:col-span-12" badge="Task 05 • Persona & Proof Agent" source="4.9★ Reviews (42) + 3 Case Studies" onEdit={onEdit}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Segment 01", "SaaS Founders & CEOs", "Pipeline velocity & CAC payback"],
              ["Segment 02", "VP of Marketing / CMO", "Multi-channel attribution & ROI"],
              ["Segment 03", "Growth & Demand Leads", "Paid + organic conversion scale"],
              ["Segment 04", "D2C & Tech Scale-ups", "Automated retention & SEO authority"],
            ].map(([segment, role, goal]) => (
              <div key={segment} className="rounded-lg border border-outline-variant/70 bg-surface-lowest p-3">
                <span className="block text-xs text-primary">{segment}</span>
                <p className="mt-0.5 text-sm font-semibold">{role}</p>
                <p className="mt-1 text-xs text-on-surface-variant">{goal}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}

function Card({
  title,
  icon,
  span,
  badge,
  source,
  onEdit,
  children,
}: {
  title: string;
  icon: string;
  span: string;
  badge: string;
  source: string;
  onEdit: (section: string) => void;
  children: ReactNode;
}) {
  return (
    <div className={`${span} flex flex-col gap-3 rounded-xl border border-outline-variant/80 bg-surface-low p-4`}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <Icon name={icon} className="text-primary" size={19} />
          {title}
        </h3>
        <button type="button" aria-label={`Edit ${title}`} className="rounded-lg p-1.5 text-on-surface-variant hover:text-primary" onClick={() => onEdit(title)}>
          <Icon name="edit" size={18} />
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <span className="rounded-full bg-secondary-container px-2 py-0.5 font-mono text-xs text-on-secondary-container">{badge}</span>
        <span className="rounded-full border border-outline-variant bg-surface-lowest px-2 py-0.5 font-mono text-xs text-on-surface-variant">Source: {source}</span>
      </div>
      {children}
    </div>
  );
}

function Field({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <p>
      <span className="block text-xs text-on-surface-variant">{label}</span>
      <span className={`mt-0.5 block text-sm ${mono ? "font-mono" : "font-medium"}`}>{value}</span>
    </p>
  );
}
