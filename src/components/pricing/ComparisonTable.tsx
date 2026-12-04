import { Check, Minus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { COMPARISON, PLANS, type CellValue } from "@/config/pricing";

/* Full feature-by-feature comparison. Scrolls horizontally on small screens. */
export default function ComparisonTable() {
  return (
    <Reveal className="glass overflow-x-auto rounded-3xl">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-white/10">
            <th className="p-5 font-semibold text-slate-400">Features</th>
            {PLANS.map((plan) => (
              <th key={plan.id} className={`p-5 text-center font-bold ${plan.popular ? "text-gradient" : "text-white"}`}>
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>

        {COMPARISON.map((section) => (
          <tbody key={section.group}>
            {/* Group label row */}
            <tr>
              <th colSpan={PLANS.length + 1} className="bg-white/[0.03] px-5 py-3 text-xs font-semibold tracking-wider text-indigo-300 uppercase">
                {section.group}
              </th>
            </tr>
            {section.rows.map((row) => (
              <tr key={row.label} className="border-b border-white/5 last:border-0">
                <td className="p-5 text-slate-300">{row.label}</td>
                {PLANS.map((plan) => (
                  <td key={plan.id} className="p-5 text-center">
                    <Cell value={row.values[plan.id]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </Reveal>
  );
}

// true → tick, false → dash, string → the text value
function Cell({ value }: { value: CellValue }) {
  if (value === true) return <Check size={18} className="mx-auto text-emerald-400" aria-label="Included" />;
  if (value === false) return <Minus size={18} className="mx-auto text-slate-600" aria-label="Not included" />;
  return <span className="font-medium text-white">{value}</span>;
}
