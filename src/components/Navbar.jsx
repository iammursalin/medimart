import { Search, ShoppingCart, UserRound, Upload } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-xl font-bold text-slate-900">MediMart</h1>
          <p className="text-xs text-slate-500">Trusted online pharmacy</p>
        </div>

        <div className="hidden flex-1 max-w-2xl items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 md:flex">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search medicines, vitamins, wellness products..."
            className="ml-3 w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        <nav className="flex items-center gap-3">
          <button className="hidden items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white sm:flex">
            <Upload className="h-4 w-4" />
            Upload Rx
          </button>
          <button className="rounded-full border border-slate-200 p-2 text-slate-700 hover:bg-slate-50">
            <UserRound className="h-5 w-5" />
          </button>
          <button className="rounded-full border border-slate-200 p-2 text-slate-700 hover:bg-slate-50">
            <ShoppingCart className="h-5 w-5" />
          </button>
        </nav>
      </div>
    </header>
  );
}
