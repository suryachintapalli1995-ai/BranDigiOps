"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Icon } from "@/components/auth-shell";
import { PasswordField } from "@/components/password-field";
import { signIn, type FormState } from "@/lib/account-actions";
import { inputClass, labelClass, primaryButtonClass } from "@/lib/ui";

const initial: FormState = { error: "" };

export function SignInForm() {
  const [state, action, pending] = useActionState(signIn, initial);

  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="userid" className={labelClass}>
          User ID or Email
        </label>
        <div className="relative flex items-center">
          <Icon name="person" className="pointer-events-none absolute left-3 text-text-muted" />
          <input
            id="userid"
            name="userid"
            type="email"
            key={state.email ?? ""}
            defaultValue={state.email ?? ""}
            placeholder="satish@brandigiops.com"
            autoComplete="username"
            required
            className={inputClass}
          />
        </div>
      </div>
      <PasswordField
        id="password"
        label="Password"
        placeholder="Enter your password"
        autoComplete="current-password"
        aside={
          <Link href="/forgot-password" className="font-label text-label-sm font-medium text-primary hover:text-primary-hover">
            Forgot password?
          </Link>
        }
      />
      {state.error ? <p className="font-label text-label-sm font-medium text-error">{state.error}</p> : null}
      <button type="submit" disabled={pending} className={primaryButtonClass}>
        <span>Sign In to Command Center</span>
        <Icon name="arrow_forward" />
      </button>
    </form>
  );
}
