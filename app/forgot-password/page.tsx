import Link from "next/link";
import { AuthShell, Icon } from "@/components/auth-shell";
import { headerButtonClass } from "@/lib/ui";
import { ForgotForm } from "./forgot-form";

export const metadata = { title: "Forgot Password" };

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      action={
        <Link href="/sign-in" className={headerButtonClass}>
          <Icon name="arrow_back" size={16} />
          <span className="md:hidden">Sign In</span>
          <span className="hidden md:inline">Back to Sign In</span>
        </Link>
      }
    >
      <ForgotForm />
    </AuthShell>
  );
}
