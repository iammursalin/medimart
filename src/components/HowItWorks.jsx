const steps = [
  ["Search", "Find medicines or wellness products fast."],
  ["Upload Rx", "Add prescriptions for regulated items."],
  ["Checkout", "Pay securely and confirm your order."],
  ["Deliver", "Receive products at your doorstep."],
];

export default function HowItWorks() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold text-slate-900">How it works</h3>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map(([title, text], index) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 p-5"
            >
              <p className="text-sm font-semibold text-emerald-600">
                Step {index + 1}
              </p>
              <h4 className="mt-2 text-lg font-semibold text-slate-900">
                {title}
              </h4>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
