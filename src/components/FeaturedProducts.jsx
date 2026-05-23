import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function FeaturedProducts({ products = [] }) {
  const { addToCart } = useCart();

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">
              Featured products
            </h3>
            <p className="mt-2 text-slate-600">
              A clean product grid for the homepage preview.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex h-40 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-50 to-sky-50 text-slate-400">
                Product Image
              </div>
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                {product.category}
              </p>
              <h4 className="mt-3 text-lg font-semibold text-slate-900">
                {product.name}
              </h4>
              <p className="mt-1 text-sm text-slate-500">{product.brand}</p>
              <div className="mt-4 flex items-center gap-3">
                <span className="text-lg font-bold text-slate-900">
                  ${product.price.toFixed(2)}
                </span>
              </div>
              <div className="mt-5 flex gap-3">
                <button
                  onClick={() => addToCart(product)}
                  className="flex-1 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Add to Cart
                </button>
                <Link
                  to={`/product/${product.id}`}
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
