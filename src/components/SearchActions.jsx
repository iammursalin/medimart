export default function SearchActions({ search, setSearch, onShowAll }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="flex-1">
            <p className="text-sm font-medium text-emerald-700">
              Search and quick actions
            </p>
            <h3 className="mt-2 text-2xl font-bold text-slate-900">
              Find medicines fast and take action right away
            </h3>
            <p className="mt-2 text-slate-600">
              Search products, upload a prescription, or contact support in one
              place.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 lg:max-w-xl lg:flex-row">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by medicine name, brand, or category"
              className="w-full rounded-full border border-slate-300 px-5 py-3 text-sm outline-none focus:border-emerald-500"
            />
            <button
              onClick={onShowAll}
              className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Show all
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
