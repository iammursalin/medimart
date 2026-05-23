import { Link, NavLink, Route, Routes } from "react-router-dom";
import { CartProvider, useCart } from "./context/CartContext";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Prescription from "./pages/Prescription";

function Layout({ children }) {
  const { cart } = useCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-xl font-bold text-emerald-700">
            MediMart
          </Link>
          <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-emerald-700" : "hover:text-slate-900"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/shop"
              className={({ isActive }) =>
                isActive ? "text-emerald-700" : "hover:text-slate-900"
              }
            >
              Shop
            </NavLink>
            <NavLink
              to="/prescription"
              className={({ isActive }) =>
                isActive ? "text-emerald-700" : "hover:text-slate-900"
              }
            >
              Upload Rx
            </NavLink>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? "text-emerald-700" : "hover:text-slate-900"
              }
            >
              Cart ({count})
            </NavLink>
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-slate-200 bg-slate-950 px-4 py-8 text-center text-sm text-slate-400">
        © 2026 MediMart
      </footer>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/product/:id" element={<Product />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/prescription" element={<Prescription />} />
    </Routes>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Layout>
        <AppRoutes />
      </Layout>
    </CartProvider>
  );
}
