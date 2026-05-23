export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <h4 className="text-xl font-bold text-white">MediMart</h4>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            A clean, trusted pharmacy ecommerce design built with React and
            Tailwind.
          </p>
        </div>
        <div>
          <h5 className="text-sm font-semibold uppercase tracking-wide text-white">
            Support
          </h5>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>Help Center</li>
            <li>Shipping & Returns</li>
            <li>Prescription Policy</li>
          </ul>
        </div>
        <div>
          <h5 className="text-sm font-semibold uppercase tracking-wide text-white">
            Contact
          </h5>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>support@medimart.com</li>
            <li>+880 1234 567890</li>
            <li>Dhaka, Bangladesh</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
