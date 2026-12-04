"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail } from "lucide-react";
import { btnPrimary } from "@/components/ui/styles";
import { Divider, Field, GoogleButton, PasswordField } from "./fields";

export default function LoginForm() {
  const router = useRouter();
  // UI only — authentication API will be connected in the backend phase
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: send credentials to the auth endpoint
    router.push("/dashboard"); // preview only: go straight to the dashboard UI
  };

  return (
    <>
      <GoogleButton />
      <Divider />

      <form onSubmit={handleSubmit} className="space-y-5">
        <Field id="email" name="email" type="email" label="Email address" icon={Mail} placeholder="you@example.com" autoComplete="email" required />
        <PasswordField id="password" name="password" label="Password" icon={Lock} placeholder="Enter your password" autoComplete="current-password" required />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-slate-400">
            <input type="checkbox" name="remember" className="size-4 accent-indigo-500" /> Remember me
          </label>
          {/* Password reset page not built yet */}
          <Link href="#" className="font-medium text-indigo-300 hover:text-white">
            Forgot password?
          </Link>
        </div>

        <button type="submit" className={`${btnPrimary} w-full`}>
          Log in
        </button>
      </form>
    </>
  );
}
