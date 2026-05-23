export default function Checkout() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">
        Checkout
      </h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Shipping details
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <input
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none"
              placeholder="First name"
            />
            <input
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none"
              placeholder="Last name"
            />
            <input
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none sm:col-span-2"
              placeholder="Address"
            />
            <input
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none"
              placeholder="City"
            />
            <input
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none"
              placeholder="Phone number"
            />
          </div>
        </section>
        <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-6 h-fit">
          <h2 className="text-xl font-semibold text-slate-900">Payment</h2>
          <p className="mt-3 text-sm text-slate-600">
            Card, mobile payment, or cash on delivery can go here.
          </p>
          <button className="mt-6 w-full rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700">
            Place Order
          </button>
        </aside>
      </div>
    </main>
  );
}
