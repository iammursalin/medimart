const items = [
  ["Licensed Pharmacy", "We keep safety and compliance at the center."],
  ["Original Products", "Sourced from verified distributors."],
  ["Fast Support", "Chat with our team or pharmacists."],
  ["Easy Delivery", "Simple checkout and fast delivery options."],
];

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold text-slate-900">Why choose us</h3>
        <p className="mt-2 text-slate-600">
          A few reasons customers can trust the platform.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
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
      </div>
    </section>
  );
}
