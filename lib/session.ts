import { cookies } from "next/headers";
import { parseStore } from "@/lib/auth.mjs";

export type AccountStore = {
  users: { email: string; website: string; salt: string; hash: string; face?: boolean; faceAsk?: boolean; profile?: boolean }[];
  pending?: { email: string; website: string; mode: "signup" | "reset" };
  session?: string;
};

const COOKIE = "bdo";

export async function readStore(): Promise<AccountStore> {
  const jar = await cookies();
  return parseStore(jar.get(COOKIE)?.value ?? "") as AccountStore;
}

export async function writeStore(store: AccountStore) {
  const jar = await cookies();
  jar.set(COOKIE, JSON.stringify(store), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
  });
}
