import { FileText, Lock, ShieldCheck } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { container } from "@/components/ui/styles";

// Product principles from the spec — the AI assists, the user stays in control
const PRINCIPLES = [
  { icon: ShieldCheck, title: "You approve every send", text: "No email ever leaves your account without your explicit review and approval. No bulk spam." },
  { icon: FileText, title: "Your resume stays yours", text: "AI suggestions are saved as new versions. Your original document is never silently overwritten." },
  { icon: Lock, title: "Private & secure", text: "Encrypted data, private file storage, and full control to export or delete your data anytime." },
];

export default function Trust() {
  return (
    <section className="py-20 sm:py-24">
      <div className={container}>
        <Reveal from="scale" className="glass relative overflow-hidden rounded-[2rem] p-6 sm:p-12">
          <div className="absolute -bottom-32 -left-32 size-[28rem] bg-[radial-gradient(closest-side,rgb(30_123_255/0.2),transparent)]" />
          <h2 className="relative mb-10 max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            AI that works for you — <span className="text-gradient">with you in control</span>
          </h2>
          <div className="relative grid gap-8 md:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                style={{ transitionDelay: `${300 + i * 150}ms` }}
                className="translate-y-6 opacity-0 transition duration-700 group-data-visible:translate-y-0 group-data-visible:opacity-100"
              >
                <Icon className="mb-4 text-violet-300" />
                <h3 className="mb-2 font-bold text-white">{title}</h3>
                <p className="text-sm text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
