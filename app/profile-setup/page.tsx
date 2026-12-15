import Link from "next/link";
import { redirect } from "next/navigation";
import { readStore } from "@/lib/session";
import { headerButtonClass } from "@/lib/ui";
import { skipProfile } from "@/lib/account-actions";
import { ProfileSetup } from "./setup-screen";

export const metadata = { title: "Set up your Brand Profile" };

export default async function ProfileSetupPage() {
  const store = await readStore();
  const user = store.users.find((item) => item.email === store.session);
  if (!user) redirect("/sign-in");
  const website = user.website ? (user.website.startsWith("http") ? user.website : `https://${user.website}`) : "";

  return (
    <div className="flex min-h-screen flex-col bg-background md:h-dvh md:overflow-hidden">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border/20 bg-brand-header px-4 text-on-primary md:px-6">
        <Link href="/profile" aria-label="BranDigiOps">
          <img src="/logo.png" alt="" className="h-12 w-auto object-contain" />
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden font-body text-body-sm text-accent sm:inline">{user.email}</span>
          <form action={skipProfile}>
            <button type="submit" className={headerButtonClass}>
              Skip Setup
            </button>
          </form>
        </div>
      </header>
      <ProfileSetup website={website} />
    </div>
  );
}
