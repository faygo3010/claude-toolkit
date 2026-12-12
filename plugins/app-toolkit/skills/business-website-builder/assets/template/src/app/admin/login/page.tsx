import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-20">
      <div className="w-full max-w-sm border-2 border-hairline bg-paper-deep/80 p-7 sm:p-9">
        <p className="font-pixel text-[10px] uppercase text-signal">Lead &amp; Pixel</p>
        <h1 className="font-display mt-3 text-3xl text-ink">Admin login</h1>
        <LoginForm />
      </div>
    </main>
  );
}
