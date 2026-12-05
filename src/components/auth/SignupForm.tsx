'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Briefcase, Lock, Mail, User } from 'lucide-react';
import { btnPrimary } from '@/components/ui/styles';
import axios from 'axios';
import { Divider, Field, GoogleButton, PasswordField } from './fields';

/* ---------- Password strength (0–4) based on simple rules ---------- */
const STRENGTH_LABELS = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
const STRENGTH_COLORS = [
  'bg-rose-500',
  'bg-rose-500',
  'bg-amber-400',
  'bg-sky-400',
  'bg-emerald-400',
];

function getStrength(pw: string) {
  return [
    pw.length >= 8,
    /[A-Z]/.test(pw) && /[a-z]/.test(pw),
    /\d/.test(pw),
    /[^A-Za-z0-9]/.test(pw),
  ].filter(Boolean).length;
}

export default function SignupForm() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const strength = getStrength(password);
  const mismatch = confirm.length > 0 && confirm !== password;

  const router = useRouter();
  // UI only — registration API will be connected in the backend phase
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mismatch) return;
    // TODO: send form data to the registration endpoint
    router.push('/dashboard'); // preview only: go straight to the dashboard UI
  };

  const handleBackend = async () => {
    try {
    } catch (error) {
      console.log(error);
      alert(``);
    }
  };

  return (
    <>
      <GoogleButton />
      <Divider />

      <form onSubmit={handleSubmit} className="space-y-5">
        <Field
          id="name"
          name="name"
          label="Full name"
          icon={User}
          placeholder="Your full name"
          autoComplete="name"
          required
        />
        <Field
          id="email"
          name="email"
          type="email"
          label="Email address"
          icon={Mail}
          placeholder="you@example.com"
          autoComplete="email"
          required
        />

        <div>
          <PasswordField
            id="password"
            name="password"
            label="Password"
            icon={Lock}
            placeholder="Create a strong password"
            autoComplete="new-password"
            minLength={8}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {/* Strength meter */}
          {password && (
            <div className="mt-3">
              <div className="grid grid-cols-4 gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full ${i < strength ? STRENGTH_COLORS[strength] : 'bg-white/10'}`}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-xs text-slate-400">{STRENGTH_LABELS[strength]}</p>
            </div>
          )}
        </div>

        <PasswordField
          id="confirm"
          name="confirm"
          label="Confirm password"
          icon={Lock}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={mismatch ? "Passwords don't match" : undefined}
        />

        <label className="flex items-start gap-3 text-sm text-slate-400">
          <input
            type="checkbox"
            name="terms"
            required
            className="mt-0.5 size-4 accent-indigo-500"
          />
          <span>
            I agree to the{' '}
            <Link href="#" className="text-indigo-300 hover:text-white">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="#" className="text-indigo-300 hover:text-white">
              Privacy Policy
            </Link>
          </span>
        </label>

        <button type="submit" className={`${btnPrimary} w-full`}>
          Create account
        </button>
      </form>
    </>
  );
}
