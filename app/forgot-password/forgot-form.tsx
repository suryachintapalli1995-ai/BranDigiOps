"use client";

import { useActionState, useState } from "react";
import { Icon } from "@/components/auth-shell";
import { beginReset, type FormState } from "@/lib/account-actions";
import { inputClass, labelClass, primaryButtonClass } from "@/lib/ui";

const initial: FormState = { error: "" };

export function ForgotForm() {
  const [email, setEmail] = useState("");
  const [state, action, pending] = useActionState(beginReset, initial);

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div className="flex flex-col gap-1">
        <span className="inline-flex items-center gap-1 self-start rounded-full bg-surface-container px-2 py-1 font-label text-label-sm font-medium text-primary">
          <Icon name="key" size={14} />
          Password Recovery
        </span>
        <h1 className="font-headline text-headline-sm font-semibold text-balance text-text-primary md:text-headline-md">
          Forgot your password?
        </h1>
        <p className="font-body text-body-sm text-pretty text-text-secondary md:hidden">
          Enter your work email and we&apos;ll send a reset link so you can set a new password.
        </p>
        <p className="hidden font-body text-body-sm text-pretty text-text-secondary md:block">
          Enter your work email and we&apos;ll send you a reset link. Click the link in your email to set a new password.
        </p>
      </div>
      <form
        className="flex flex-col gap-4"
        action={action}
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="reset-email" className={labelClass}>
            Work Email ID
          </label>
          <div className="relative flex items-center">
            <Icon name="mail" className="pointer-events-none absolute left-3 text-text-muted" />
            <input
              id="reset-email"
              name="email"
              type="email"
              required
              value={email}
              placeholder="satish@brandigiops.com"
              autoComplete="email"
              onChange={(event) => setEmail(event.target.value)}
              className={inputClass}
            />
          </div>
        </div>
        {state.error ? <p className="font-label text-label-sm font-medium text-error">{state.error}</p> : null}
        <button type="submit" disabled={pending} className={primaryButtonClass}>
          <Icon name="mark_email_read" />
          Send Reset Link
        </button>
      </form>
    </div>
  );
}
