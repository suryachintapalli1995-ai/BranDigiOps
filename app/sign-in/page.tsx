import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { headerButtonClass } from "@/lib/ui";
import { SignInForm } from "./sign-in-form";

export const metadata = { title: "Sign In" };

export default function SignInPage() {
  return (
    <AuthShell
      action={
        <>
          <span className="hidden font-body text-body-sm text-accent md:inline">New to BranDigiOps?</span>
          <Link href="/sign-up" className={headerButtonClass}>
            Sign Up
          </Link>
        </>
      }
    >
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-headline-sm font-semibold text-balance text-text-primary md:text-headline-md">
          Sign in to BranDigiOps
        </h1>
        <p className="font-body text-body-sm text-pretty text-text-secondary">
          Enter your credentials to open your Command Center.
        </p>
      </div>
      <SignInForm />
      <div className="flex items-center justify-center gap-1 border-t border-border-subtle pt-4">
        <span className="font-body text-body-sm text-text-secondary md:hidden">New here?</span>
        <span className="hidden font-body text-body-sm text-text-secondary md:inline">Don&apos;t have a workspace?</span>
        <Link href="/sign-up" className="font-label text-body-sm font-medium text-primary hover:text-primary-hover">
          Create an account
        </Link>
      </div>
    </AuthShell>
  );
}
