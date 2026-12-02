import React, { useContext, useState } from "react";
import { MyStore } from "../context/MyWebsite";

const TAX_RATE = 0.08;

const formatPrice = (value) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD" });

const Cart = () => {
  // Local copy so quantity and remove actually work
  const {cartItems} = useContext(MyStore);

  const [items, setItems] = useState(
    cartItems.map((item) => ({ ...item, quantity: item.quantity ?? 1 }))
  );


  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex items-baseline justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Shopping cart
          </h1>
          <p className="text-sm text-slate-500">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {/* Left column: all items live in ONE column */}
          <div className="space-y-4 lg:col-span-2">
            {items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <p className="text-lg font-semibold text-slate-900">
                  Your cart is empty
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Add something to get started.
                </p>
              </div>
            ) : (
              items.map((cartItem) => (
                <div
                  key={cartItem.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
                >
                  <div className="flex flex-col gap-6 sm:flex-row">
                    {/* Image */}
                    <div className="flex h-48 w-full shrink-0 items-center justify-center rounded-xl bg-white p-4 ring-1 ring-slate-100 sm:h-40 sm:w-40">
                      <img
                        src={cartItem.image}
                        alt={cartItem.title}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium capitalize text-indigo-700">
                            {cartItem.category}
                          </span>
                          <h2 className="mt-2 text-lg font-semibold text-slate-900">
                            {cartItem.title}
                          </h2>
                        </div>
                        <p className="shrink-0 text-lg font-semibold text-slate-900">
                          {formatPrice(cartItem.price * cartItem.quantity)}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-500">
                        {cartItem.description}
                      </p>

                      {/* Actions */}
                      <div className="mt-5 flex items-center justify-between sm:mt-auto sm:pt-5">
                        <div className="inline-flex items-center rounded-lg border border-slate-200">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            
                            disabled={cartItem.quantity <= 1}
                            className="h-9 w-9 text-lg text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent"
                          >
                            −
                          </button>
                          <span className="w-10 text-center text-sm font-medium text-slate-900">
                            {cartItem.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            
                            className="h-9 w-9 text-lg text-slate-600 hover:bg-slate-50"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          className="flex items-center gap-1.5 text-sm font-medium text-rose-600 hover:text-rose-700"
                        >
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M6 7h12M9 7V4h6v3m-8 0l1 13h8l1-13"
                            />
                          </svg>
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            <button
              type="button"
              className="pt-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              ← Continue shopping
            </button>
          </div>

          {/* Right column: order summary */}
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-8">
            <h2 className="text-lg font-semibold text-slate-900">
              Order summary
            </h2>

            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Subtotal</dt>
                <dd className="font-medium text-slate-900">
                  {formatPrice(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Shipping</dt>
                <dd className="font-medium text-emerald-600">Free</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Tax</dt>
                <dd className="font-medium text-slate-900">
                  {formatPrice(tax)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-4 text-base">
                <dt className="font-semibold text-slate-900">Total</dt>
                <dd className="font-semibold text-slate-900">
                  {formatPrice(total)}
                </dd>
              </div>
            </dl>

            {/* Promo code */}
            <div className="mt-6 flex gap-2">
              <input
                type="text"
                placeholder="Promo code"
                aria-label="Promo code"
                className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
              <button
                type="button"
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Apply
              </button>
            </div>

            <button
              type="button"
              disabled={items.length === 0}
              className="mt-6 w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Checkout
            </button>

            <p className="mt-4 text-center text-xs text-slate-400">
              Secure checkout · Free returns within 30 days
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Cart;