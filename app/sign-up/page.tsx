import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { headerButtonClass } from "@/lib/ui";
import { SignUpForm } from "./sign-up-form";

export const metadata = { title: "Sign Up" };

export default function SignUpPage() {
  return (
    <AuthShell
      wide
      action={
        <>
          <span className="hidden font-body text-body-sm text-accent md:inline">Already have an account?</span>
          <Link href="/sign-in" className={headerButtonClass}>
            Sign In
          </Link>
        </>
      }
    >
      <SignUpForm />
    </AuthShell>
  );
}
