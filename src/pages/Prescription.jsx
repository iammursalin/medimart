export default function Prescription() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">
        Upload Prescription
      </h1>
      <div className="mt-8 rounded-3xl border border-dashed border-emerald-400 bg-emerald-50 p-10 text-center">
        <p className="text-lg font-semibold text-slate-900">
          Drag and drop your prescription here
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Supported file types: PDF, JPG, PNG
        </p>
        <button className="mt-6 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">
          Choose File
        </button>
      </div>
    </main>
  );
}
