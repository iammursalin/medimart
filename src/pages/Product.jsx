import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const product = {
  id: 1,
  name: "Paracetamol 500mg",
  brand: "MediCare",
  price: "$4.99",
  category: "Pain Relief",
  description:
    "A trusted option for fast relief from fever and mild to moderate pain. Always read the label and use as directed.",
  details: ["Pack of 10 tablets", "Fast relief", "Suitable for adults"],
};

export default function Product() {
  const { id } = useParams();
  const { addToCart } = useCart();

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-linear-to-br from-emerald-50 to-sky-50 p-8 text-center text-slate-400">
          Product Image Placeholder
        </div>
        <div>
          <p className="text-sm font-medium text-emerald-700">
            {product.category}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
            {product.name}
          </h1>
          <p className="mt-2 text-slate-500">Brand: {product.brand}</p>
          <p className="mt-6 text-3xl font-bold text-slate-900">
            {product.price}
          </p>
          <p className="mt-4 text-slate-600">{product.description}</p>

          <ul className="mt-6 space-y-2 text-sm text-slate-600">
            {product.details.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => addToCart(product)}
              className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Add to Cart
            </button>
            <Link
              to="/checkout"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Buy Now
            </Link>
          </div>

          <p className="mt-6 text-xs text-slate-400">Product ID: {id}</p>
        </div>
      </div>
    </main>
  );
}
