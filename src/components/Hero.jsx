export default function Hero() {
  return (
    <section className="bg-linear-to-br from-emerald-50 via-white to-sky-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center">
          <span className="mb-4 inline-flex w-fit rounded-full bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-700">
            Safe medicine delivery, fast and easy
          </span>
          <h2 className="max-w-xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Your trusted pharmacy store, built for comfort and care.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">
            Browse verified medicines, upload prescriptions, and get wellness
            products delivered to your door with a simple, secure experience.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 hover:bg-emerald-700">
              Shop Medicines
            </button>
            <button className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-white">
              Consult Pharmacist
            </button>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-600">
            <span>Licensed pharmacy</span>
            <span>•</span>
            <span>Secure checkout</span>
            <span>•</span>
            <span>Fast delivery</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-6 top-10 h-28 w-28 rounded-full bg-emerald-200/60 blur-3xl" />
          <div className="absolute right-0 top-24 h-32 w-32 rounded-full bg-sky-200/70 blur-3xl" />
          <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-emerald-50 p-4">
                <p className="text-sm font-medium text-emerald-700">
                  Prescription Ready
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  1–2 hrs
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Average approval time
                </p>
              </div>
              <div className="rounded-2xl bg-sky-50 p-4">
                <p className="text-sm font-medium text-sky-700">
                  Delivery Coverage
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-900">24/7</p>
                <p className="mt-1 text-sm text-slate-600">
                  Order anytime, anywhere
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 p-4">
              <p className="text-sm font-semibold text-slate-900">
                Today’s highlighted care pack
              </p>
              <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                <div>
                  <p className="font-medium text-slate-900">
                    Family Wellness Kit
                  </p>
                  <p className="text-sm text-slate-600">
                    Vitamins, sanitizer, thermometer
                  </p>
                </div>
                <span className="rounded-full bg-emerald-600 px-3 py-1 text-sm font-semibold text-white">
                  -$12
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
