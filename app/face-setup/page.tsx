import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { readStore } from "@/lib/session";
import { FaceSetup } from "./face-setup";

export const metadata = { title: "Set up Face ID" };

export default async function FaceSetupPage() {
  const store = await readStore();
  const user = store.users.find((item) => item.email === store.session);
  if (!user) redirect("/sign-in");
  if (user.face || user.faceAsk === false) redirect(user.profile ? "/profile" : "/profile-setup");

  return (
    <AuthShell action={<span className="font-body text-body-sm text-accent">{user.email}</span>}>
      <FaceSetup />
    </AuthShell>
  );
}
