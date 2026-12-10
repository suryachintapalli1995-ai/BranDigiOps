"use client";

import { useActionState } from "react";
import { PasswordField } from "@/components/password-field";
import { Icon } from "@/components/auth-shell";
import { primaryButtonClass } from "@/lib/ui";
import { savePassword, type FormState } from "@/lib/account-actions";

const initial: FormState = { error: "" };

export function SetPasswordForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(savePassword, initial);

  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="email" value={email} />
      <PasswordField id="password" label="Set Password" placeholder="Min. 8 characters" autoComplete="new-password" />
      <PasswordField
        id="confirm"
        label="Confirm Password"
        placeholder="Re-enter password"
        autoComplete="new-password"
      />
      {state.error ? <p className="font-label text-label-sm font-medium text-error">{state.error}</p> : null}
      <button type="submit" disabled={pending} className={primaryButtonClass}>
        <span className="md:hidden">Save &amp; Open Command Center</span>
        <span className="hidden md:inline">Save Password &amp; Open Command Center</span>
        <Icon name="arrow_forward" />
      </button>
    </form>
  );
}
