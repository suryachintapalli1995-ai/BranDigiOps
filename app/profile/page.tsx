import { redirect } from "next/navigation";
import { readStore } from "@/lib/session";
import { ProfileScreen } from "./profile-screen";

export const metadata = { title: "My Brand Profile" };

export default async function ProfilePage() {
  const store = await readStore();
  const signedIn = store.session && store.users.some((user) => user.email === store.session);
  if (!signedIn) redirect("/sign-in");
  return <ProfileScreen />;
}
