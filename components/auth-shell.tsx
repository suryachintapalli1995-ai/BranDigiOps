import Link from "next/link";

export function Icon({
  name,
  className = "",
  size = 18,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  return (
    <span className={`material-symbols-outlined ${className}`} style={{ fontSize: size }} aria-hidden="true">
      {name}
    </span>
  );
}

export function AuthShell({
  action,
  children,
  wide,
}: {
  action: React.ReactNode;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-border/20 bg-brand-header px-4 text-on-primary md:px-6">
        <Link href="/sign-in" aria-label="BranDigiOps" className="shrink-0">
          <img src="/logo.png" alt="" className="h-12 w-auto object-contain" />
        </Link>
        <div className="flex items-center gap-2 md:gap-4">{action}</div>
      </header>
      <main className="flex flex-1 items-center justify-center p-4 md:p-6">
        <section
          className={`flex w-full flex-col gap-4 rounded-xl border border-border bg-surface p-4 shadow-sm md:gap-6 md:p-8 ${wide ? "max-w-lg" : "max-w-md"}`}
        >
          {children}
        </section>
      </main>
    </div>
  );
}
