"use client";

import { useActionState, useState } from "react";
import { Icon } from "@/components/auth-shell";
import { emailDomain } from "@/lib/auth.mjs";
import { beginSignup, type FormState } from "@/lib/account-actions";
import { inputClass, labelClass, primaryButtonClass } from "@/lib/ui";

const initial: FormState = { error: "" };

export function SignUpForm() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [noWebsite, setNoWebsite] = useState(false);
  const [state, action, pending] = useActionState(beginSignup, initial);

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-headline-sm font-semibold text-balance text-text-primary md:text-headline-md">
          <span className="md:hidden">Create workspace</span>
          <span className="hidden md:inline">Create your workspace</span>
        </h1>
        <p className="font-body text-body-sm text-pretty text-text-secondary md:hidden">
          Enter your work email and website. We&apos;ll send a verification link so you can set your password.
        </p>
        <p className="hidden font-body text-body-sm text-pretty text-text-secondary md:block">
          Enter your work email and company website. We&apos;ll send a verification link to set your password.
        </p>
      </div>
      <form
        className="flex flex-col gap-4"
        action={(formData) => {
          if (noWebsite) formData.set("website", "");
          action(formData);
        }}
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className={labelClass}>
            Work Email ID
          </label>
          <div className="relative flex items-center">
            <Icon name="mail" className="pointer-events-none absolute left-3 text-text-muted" />
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              placeholder="satish@brandigiops.com"
              autoComplete="email"
              onChange={(event) => {
                const next = event.target.value;
                setEmail(next);
                if (!noWebsite) setWebsite(emailDomain(next));
              }}
              className={inputClass}
            />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="website" className={labelClass}>
              Company Website
            </label>
            {!noWebsite && emailDomain(email) ? (
              <span className="rounded-full bg-surface-container px-2 py-1 font-label text-label-sm font-medium text-primary">
                <span className="md:hidden">Auto-loaded</span>
                <span className="hidden md:inline">Auto-loaded from email</span>
              </span>
            ) : null}
          </div>
          <div className="relative flex items-center">
            <Icon name="language" className="pointer-events-none absolute left-3 text-text-muted" />
            <input
              id="website"
              name="website"
              type="text"
              value={website}
              disabled={noWebsite}
              placeholder="e.g. sparrelectronics.com"
              onChange={(event) => setWebsite(event.target.value)}
              className={inputClass}
            />
          </div>
          <p className="font-label text-label-sm font-medium text-text-secondary md:hidden">
            Editable if different (e.g. sparrl.com to sparrelectronics.com).
          </p>
          <p className="hidden font-label text-label-sm font-medium text-text-secondary md:block">
            Modify if your website differs from your email domain (e.g. sparrl.com to sparrelectronics.com).
          </p>
          <label className="inline-flex cursor-pointer items-center gap-2 pt-1">
            <input
              type="checkbox"
              checked={noWebsite}
              onChange={(event) => {
                const checked = event.target.checked;
                setNoWebsite(checked);
                setWebsite(checked ? "" : emailDomain(email));
              }}
              className="size-4 accent-primary"
            />
            <span className="font-body text-body-sm text-text-secondary">My company doesn&apos;t have a website</span>
          </label>
        </div>
        {state.error ? <p className="font-label text-label-sm font-medium text-error">{state.error}</p> : null}
        <button type="submit" disabled={pending} className={primaryButtonClass}>
          <Icon name="mark_email_read" />
          <span>Send Verification Email</span>
        </button>
      </form>
    </div>
  );
}
