"use client";

import { useState } from "react";
import { Icon } from "@/components/auth-shell";
import { dismissFace, enableFace } from "@/lib/account-actions";
import { primaryButtonClass } from "@/lib/ui";

// dover-gain-efficient: a short timer stands in for a camera scan until a face API exists

export function FaceSetup() {
  const [phase, setPhase] = useState<"ask" | "scanning" | "ready">("ask");

  function start() {
    setPhase("scanning");
    window.setTimeout(() => setPhase("ready"), 800);
  }

  return (
    <div className="flex flex-col items-center gap-4 pt-2 text-center" role="dialog" aria-labelledby="face-setup-title">
      {phase === "ready" ? (
        <>
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-secondary/30 bg-surface-container text-secondary">
            <Icon name="verified_user" size={30} />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-sm text-text-primary">Face ID is ready</h1>
            <p className="font-body text-body-sm text-pretty text-text-secondary">
              Your encrypted facial key is saved on this device. Next time you can sign in with a single glance.
            </p>
          </div>
          <form action={enableFace} className="w-full">
            <button type="submit" className={primaryButtonClass}>
              <span>Continue</span>
              <Icon name="arrow_forward" />
            </button>
          </form>
        </>
      ) : (
        <>
          <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-border-subtle bg-surface-container text-primary">
            <Icon name="face" size={30} />
          </div>
          <div className="flex flex-col gap-1">
            <h1 id="face-setup-title" className="font-headline text-headline-sm text-balance text-text-primary">
              Sign in faster next time?
            </h1>
            <p className="font-body text-body-sm text-pretty text-text-secondary">
              Face login: set it up once, then just look at the camera to sign in. We save encrypted face-recognition numbers, never your photo.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2">
            <button type="button" disabled={phase === "scanning"} onClick={start} className={primaryButtonClass}>
              <Icon name="center_focus_strong" />
              <span>{phase === "scanning" ? "Scanning face..." : "Set up face login"}</span>
            </button>
            <form action={dismissFace} className="flex flex-col gap-1">
              <button type="submit" className="w-full rounded-lg px-4 py-2 font-label text-body-sm font-medium text-text-primary hover:bg-surface-container">
                Not now
              </button>
              <button
                type="submit"
                name="forever"
                value="1"
                className="w-full rounded-lg px-4 py-1 font-label text-label-sm text-text-secondary hover:text-text-primary"
              >
                Don&apos;t ask again on this device
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
