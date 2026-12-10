import Link from "next/link";
import { AuthShell, Icon } from "@/components/auth-shell";
import { normalizeEmail } from "@/lib/auth.mjs";
import { readStore } from "@/lib/session";
import { primaryButtonClass } from "@/lib/ui";
import { SetPasswordForm } from "./set-password-form";

export const metadata = { title: "Set Password" };

export default async function SetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;
  const pending = (await readStore()).pending;
  const verified = email ? normalizeEmail(email) : "";
  const reset = pending?.mode === "reset";
  const valid = Boolean(pending && verified && pending.email === verified);

  if (!valid || !pending) {
    return (
      <AuthShell
        action={
          <Link href="/sign-in" className="font-label text-body-sm font-medium text-on-primary">
            Sign In
          </Link>
        }
      >
        <h1 className="font-headline text-headline-sm font-semibold text-text-primary md:text-headline-md">
          This link is invalid
        </h1>
        <p className="font-body text-body-sm text-text-secondary">
          Request a new verification or reset link, then open it from that screen.
        </p>
        <div className="flex flex-col gap-2">
          <Link href="/sign-up" className={primaryButtonClass}>
            Create a workspace
          </Link>
          <Link href="/forgot-password" className="text-center font-label text-body-sm font-medium text-primary">
            Forgot password?
          </Link>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      action={
        <span className="inline-flex items-center gap-1 rounded-full bg-secondary/20 px-2 py-1 font-label text-label-sm font-medium text-on-primary">
          <Icon name="verified" size={14} />
          <span className="md:hidden">Verified</span>
          <span className="hidden md:inline">Email Verified</span>
        </span>
      }
    >
      <div className="flex flex-col gap-1">
        <span className="inline-flex items-center gap-1 self-start rounded-full bg-secondary/10 px-2 py-1 font-label text-label-sm font-medium text-secondary">
          <Icon name="check_circle" size={14} />
          {verified} verified
        </span>
        <h1 className="font-headline text-headline-sm font-semibold text-balance text-text-primary md:text-headline-md">
          {reset ? "Reset your password" : "Set your password"}
        </h1>
        <p className="font-body text-body-sm text-pretty text-text-secondary">
          {reset
            ? "Reset link verified. Choose a new password to jump back into your Command Center."
            : "Your email is verified. Create a password to finish setting up your workspace."}
        </p>
      </div>
      <SetPasswordForm email={pending.email} />
    </AuthShell>
  );
}
