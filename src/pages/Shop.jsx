import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const products = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    brand: "MediCare",
    price: 4.99,
    category: "Pain Relief",
  },
  {
    id: 2,
    name: "Vitamin C Tablets",
    brand: "NutraLife",
    price: 9.49,
    category: "Vitamins",
  },
  {
    id: 3,
    name: "Cough Syrup",
    brand: "ReliefCare",
    price: 7.99,
    category: "Cold & Flu",
  },
  {
    id: 4,
    name: "BP Monitor",
    brand: "HealthPro",
    price: 29.99,
    category: "Medical Devices",
  },
  {
    id: 5,
    name: "Baby Lotion",
    brand: "CareKids",
    price: 5.99,
    category: "Baby Care",
  },
  {
    id: 6,
    name: "Face Wash",
    brand: "SkinGlow",
    price: 8.99,
    category: "Skincare",
  },
];

const categories = [
  "All",
  "Cold & Flu",
  "Pain Relief",
  "Vitamins",
  "Baby Care",
  "Skincare",
  "Medical Devices",
];

export default function Shop() {
  const { addToCart } = useCart();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("popular");

  const filteredProducts = useMemo(() => {
    let list = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.brand.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === "price-low")
      list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-high")
      list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "name")
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [search, activeCategory, sortBy]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-700">Shop</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
            Browse medicines and wellness products
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Use search, category filters, and sorting to find what you need
            quickly.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product"
            className="w-full rounded-full border border-slate-300 px-5 py-3 text-sm outline-none focus:border-emerald-500 lg:w-72"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-full border border-slate-300 px-5 py-3 text-sm outline-none focus:border-emerald-500"
          >
            <option value="popular">Sort: Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setActiveCategory(item)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              activeCategory === item
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:border-emerald-500 hover:text-emerald-700"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-slate-500">
        Showing {filteredProducts.length} products
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <article
            key={product.id}
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 flex h-44 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-50 to-sky-50 text-slate-400">
              Product Image
            </div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              {product.category}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900">
              {product.name}
            </h2>
            <p className="mt-1 text-sm text-slate-500">{product.brand}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-lg font-bold text-slate-900">
                ${product.price.toFixed(2)}
              </span>
              <Link
                to={`/product/${product.id}`}
                className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                View details
              </Link>
            </div>
            <button
              onClick={() => addToCart(product)}
              className="mt-5 w-full rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Add to Cart
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}
