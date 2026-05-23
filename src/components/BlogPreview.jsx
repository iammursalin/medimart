const posts = [
  [
    "How to buy medicines safely online",
    "Learn the basics of safe online pharmacy shopping.",
  ],
  ["Why prescription upload matters", "A quick guide to smoother fulfillment."],
  ["Daily wellness tips for families", "Simple habits for healthier living."],
];

export default function BlogPreview() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold text-slate-900">Blog preview</h3>
        <p className="mt-2 text-slate-600">
          Helpful health content for trust and SEO.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {posts.map(([title, text]) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 h-40 rounded-xl bg-linear-to-br from-sky-50 to-emerald-50" />
              <h4 className="text-lg font-semibold text-slate-900">{title}</h4>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
              <button className="mt-4 text-sm font-semibold text-emerald-700">
                Read more
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
