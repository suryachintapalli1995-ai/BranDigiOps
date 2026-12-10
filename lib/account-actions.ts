"use server";

import { redirect } from "next/navigation";
import { applyPassword, authenticate, startReset, startSignup } from "@/lib/auth.mjs";
import { readStore, writeStore, type AccountStore } from "@/lib/session";

export type FormState = { error: string; sent?: boolean; email?: string };

export async function beginSignup(_prev: FormState, formData: FormData): Promise<FormState> {
  const store = await readStore();
  const result = startSignup(store, String(formData.get("email") ?? ""), String(formData.get("website") ?? ""));
  if (result.error || !result.store?.pending) return { error: result.error ?? "Enter a valid work email." };
  await writeStore(result.store as AccountStore);
  redirect(`/set-password?email=${encodeURIComponent(result.store.pending.email)}`);
}

export async function beginReset(_prev: FormState, formData: FormData): Promise<FormState> {
  const store = await readStore();
  const result = startReset(store, String(formData.get("email") ?? ""));
  if (result.error || !result.store?.pending) return { error: result.error ?? "Enter a valid work email." };
  await writeStore(result.store as AccountStore);
  redirect(`/set-password?email=${encodeURIComponent(result.store.pending.email)}`);
}

export async function savePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const store = await readStore();
  const result = applyPassword(
    store,
    String(formData.get("email") ?? ""),
    String(formData.get("password") ?? ""),
    String(formData.get("confirm") ?? ""),
  );
  if (result.error || !result.store) return { error: result.error ?? "This link is invalid. Request a new one." };
  await writeStore(result.store as AccountStore);
  redirect("/profile");
}

export async function signIn(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("userid") ?? "");
  const store = await readStore();
  const result = authenticate(store, email, String(formData.get("password") ?? ""));
  if (result.error || !result.store) return { error: result.error ?? "Email or password is incorrect.", email };
  await writeStore(result.store as AccountStore);
  redirect("/profile");
}

export async function signOut() {
  const store = await readStore();
  await writeStore({ users: store.users });
  redirect("/sign-in");
}
