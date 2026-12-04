import Image from "next/image";
import Link from "next/link";

/* Brand lockup: transparent "P" mark (cropped from public/logo.png) + wordmark.
   The original logo has a white background, so the wordmark is rendered as text
   so it works in both themes: "Job" follows the text colour, "Pilot" uses the brand gradient. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="JobPilot home" className={`flex items-center gap-2 ${className}`}>
      <Image src="/logo-mark.png" alt="" width={36} height={34} preload />
      <span className="text-xl font-extrabold tracking-tight">
        Job<span className="text-gradient">Pilot</span>
      </span>
    </Link>
  );
}
