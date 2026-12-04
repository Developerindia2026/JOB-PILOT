import type { Metadata } from "next";
import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <div className="animate-fade-up">
      <h1 className="text-3xl font-extrabold tracking-tight text-white">Welcome back</h1>
      <p className="mt-2 mb-8 text-slate-400">Log in to continue your job search.</p>

      <LoginForm />

      <p className="mt-8 text-center text-sm text-slate-400">
        New to JobPilot?{" "}
        <Link href="/signup" className="font-semibold text-indigo-300 hover:text-white">
          Create a free account
        </Link>
      </p>
    </div>
  );
}
