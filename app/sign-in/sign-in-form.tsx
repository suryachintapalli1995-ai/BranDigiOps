"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Icon } from "@/components/auth-shell";
import { PasswordField } from "@/components/password-field";
import { faceSignIn, signIn, type FormState } from "@/lib/account-actions";
import { inputClass, labelClass, primaryButtonClass } from "@/lib/ui";

const initial: FormState = { error: "" };

export function SignInForm() {
  const [state, action, pending] = useActionState(signIn, initial);
  const [faceState, faceAction, facePending] = useActionState(faceSignIn, initial);

  return (
    <div className="flex flex-col gap-4">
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
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-border-subtle" />
        <span className="font-label text-label-sm text-text-secondary">or</span>
        <div className="h-px flex-1 bg-border-subtle" />
      </div>
      <form action={faceAction}>
        <button
          type="submit"
          disabled={facePending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface-container px-4 py-2 font-label text-body-md font-medium text-text-primary hover:bg-surface-dim disabled:opacity-60"
        >
          <Icon name="face" className="text-primary" size={20} />
          <span>{facePending ? "Verifying Face ID..." : "Sign in with Face ID"}</span>
        </button>
      </form>
      <p className="text-center font-label text-label-sm text-text-secondary">No username or password needed on this device.</p>
      {faceState.error ? <p className="font-label text-label-sm font-medium text-error">{faceState.error}</p> : null}
    </div>
  );
}
