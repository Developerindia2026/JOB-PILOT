"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Card, btnBrand, btnSecondary, inputClass, labelClass } from "./ui";

// No data source yet: filled in once the profile is loaded from the database
const USER = { name: "", email: "", designation: "" };
const PARSED_RESUME: { skills: string[] } = { skills: [] };

const WORK_MODES = ["Remote", "Hybrid", "On-site"];
const EMPLOYMENT = ["Full-time", "Internship", "Part-time", "Contract"];

/* Small labelled input helper to keep the form readable */
function Field({ label, className = "", ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className={`block ${className}`}>
      <span className={labelClass}>{label}</span>
      <input className={inputClass} {...props} />
    </label>
  );
}

/* Chip list with add / remove (used for skills, roles, locations) */
function ChipInput({ label, initial, placeholder }: { label: string; initial: string[]; placeholder: string }) {
  const [items, setItems] = useState(initial);
  const [value, setValue] = useState("");
  const add = () => {
    const v = value.trim();
    if (v && !items.includes(v)) setItems([...items, v]);
    setValue("");
  };
  return (
    <div>
      <span className={labelClass}>{label}</span>
      <div className="flex flex-wrap gap-2 rounded-xl border border-white/10 bg-ink-800 p-2 focus-within:border-indigo-400">
        {items.map((s) => (
          <span key={s} className="flex items-center gap-1 rounded-lg bg-indigo-500/15 py-1 pr-1 pl-2.5 text-sm text-indigo-100">
            {s}
            <button type="button" onClick={() => setItems(items.filter((i) => i !== s))} aria-label={`Remove ${s}`} className="rounded p-0.5 hover:bg-white/10">
              <X size={12} />
            </button>
          </span>
        ))}
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            }
          }}
          onBlur={add}
          placeholder={placeholder}
          className="min-w-32 flex-1 bg-transparent px-1 py-1 text-sm text-white outline-none placeholder:text-slate-500"
        />
      </div>
    </div>
  );
}

/* Multi-select pill group */
function PillGroup({ label, options, initial }: { label: string; options: string[]; initial: string[] }) {
  const [selected, setSelected] = useState(initial);
  return (
    <div>
      <span className={labelClass}>{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = selected.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => setSelected(on ? selected.filter((s) => s !== o) : [...selected, o])}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                on ? "border-indigo-400 bg-indigo-500/15 text-white" : "border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ProfileForm() {
  return (
    // TODO: submit to the profile endpoint (validated with Zod on the server)
    <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
      <Card title="Personal information">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Full name" defaultValue={USER.name} autoComplete="name" />
          <Field label="Email" type="email" defaultValue={USER.email} autoComplete="email" />
          <Field label="Phone (optional)" type="tel" placeholder="+91 98765 43210" autoComplete="tel" />
          <Field label="Portfolio / LinkedIn" type="url" placeholder="https://" />
        </div>
      </Card>

      <Card title="Professional details">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Professional designation" defaultValue={USER.designation} />
          <Field label="Total experience" defaultValue="2 years" />
          <Field label="Current company" defaultValue="Bluewave Labs" />
          <label className="block">
            <span className={labelClass}>Notice period</span>
            <select defaultValue="30 days" className={inputClass}>
              {["Immediate", "15 days", "30 days", "60 days", "90 days"].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <div className="sm:col-span-2">
            <ChipInput label="Skills" initial={PARSED_RESUME.skills.slice(0, 8)} placeholder="Add a skill and press Enter" />
          </div>
        </div>
      </Card>

      <Card title="Job preferences" description="Used to rank and filter your matches">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <ChipInput label="Preferred roles" initial={["Frontend Developer", "Full Stack Developer"]} placeholder="Add a role" />
          </div>
          <div className="sm:col-span-2">
            <ChipInput label="Preferred locations" initial={["Bengaluru", "Remote"]} placeholder="Add a city" />
          </div>
          <PillGroup label="Work mode" options={WORK_MODES} initial={["Remote", "Hybrid"]} />
          <PillGroup label="Employment type" options={EMPLOYMENT} initial={["Full-time"]} />
          <Field label="Expected salary (₹ LPA)" type="number" defaultValue={18} min={0} />
          <Field label="Current salary (optional, ₹ LPA)" type="number" placeholder="Kept private" min={0} />
        </div>
      </Card>

      <Card title="Career objective">
        <textarea
          rows={4}
          defaultValue="Looking for a product-focused frontend role where I can own user-facing features and grow into a full stack engineer."
          className={inputClass}
        />
      </Card>

      {/* Sticky save bar */}
      <div className="sticky bottom-4 flex justify-end gap-3 rounded-2xl border border-white/10 bg-ink-900 p-3">
        <button type="reset" className={btnSecondary}>
          Discard
        </button>
        <button type="submit" className={btnBrand}>
          Save changes
        </button>
      </div>
    </form>
  );
}
