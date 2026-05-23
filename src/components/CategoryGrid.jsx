import { Link } from "react-router-dom";
import { Upload, Stethoscope, Truck, ScanSearch } from "lucide-react";

const actions = [
  { icon: Upload, label: "Upload Prescription", to: "/prescription" },
  { icon: ScanSearch, label: "Find Medicine", to: "/shop" },
  { icon: Stethoscope, label: "Talk to Pharmacist", to: "/shop" },
  { icon: Truck, label: "Track Delivery", to: "/cart" },
];

export default function QuickActions() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {actions.map(({ icon: Icon, label, to }) => (
          <Link
            key={label}
            to={to}
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <Icon className="h-5 w-5" />
            </span>
            <span className="font-semibold text-slate-900">{label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
