import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import SignupForm from "@/components/auth/SignupForm";
import SelectedPlan from "@/components/auth/SelectedPlan";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage() {
  return (
    <div className="animate-fade-up">
      <h1 className="text-3xl font-extrabold tracking-tight text-white">Create your account</h1>
      <p className="mt-2 mb-8 text-slate-400">Start free — no credit card required.</p>

      {/* Reads search params, so it must sit inside Suspense */}
      <Suspense>
        <SelectedPlan />
      </Suspense>

      <SignupForm />

      <p className="mt-8 text-center text-sm text-slate-400">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-indigo-300 hover:text-white">
          Log in
        </Link>
      </p>
    </div>
  );
}
