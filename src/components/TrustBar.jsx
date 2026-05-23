const items = [
  ["Verified medicines", "Every product is sourced with care"],
  ["Secure payments", "Protected checkout experience"],
  ["Fast delivery", "Same-day on selected areas"],
  ["Pharmacist support", "Help when you need it"],
];

export default function TrustBar() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map(([title, text]) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h4 className="font-semibold text-slate-900">{title}</h4>
            <p className="mt-2 text-sm text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
