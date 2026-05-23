import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQty } = useCart();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = cart.length ? 3.99 : 0;
  const total = subtotal + delivery;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">Cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {cart.length === 0 ? (
            <p className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-600">
              Your cart is empty.
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    {item.name}
                  </h2>
                  <p className="text-sm text-slate-500">
                    Price: ${item.price.toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={(e) =>
                      updateQty(item.id, Math.max(1, Number(e.target.value)))
                    }
                    className="w-20 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm font-semibold text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <aside className="h-fit rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-xl font-semibold text-slate-900">
            Order summary
          </h2>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <p>Subtotal: ${subtotal.toFixed(2)}</p>
            <p>Delivery: ${delivery.toFixed(2)}</p>
            <p className="font-semibold text-slate-900">
              Total: ${total.toFixed(2)}
            </p>
          </div>
          <Link
            to="/checkout"
            className="mt-6 block rounded-full bg-slate-900 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-slate-800"
          >
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </main>
  );
}
