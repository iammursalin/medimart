const support = [
  ["Live chat", "Get quick help from the support team."],
  ["Ask a pharmacist", "Talk to a professional about usage and dosage."],
  ["Care guidance", "Helpful answers for common product questions."],
];

export default function PharmacistSupport() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold text-slate-900">
          Doctor and pharmacist support
        </h3>
        <p className="mt-2 text-slate-600">
          Build trust by showing that expert help is available.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {support.map(([title, text]) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h4 className="font-semibold text-slate-900">{title}</h4>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
