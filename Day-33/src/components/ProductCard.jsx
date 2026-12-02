import React, { useContext } from "react";
import { MyStore } from "../context/MyWebsite";

const Stars = ({ rate }) => {
  const rounded = Math.round(rate * 2) / 2; // nearest 0.5

  return (
    <div className="flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = rounded >= i ? 100 : rounded >= i - 0.5 ? 50 : 0;
        return (
          <span key={i} className="relative inline-block h-4 w-4">
            {/* empty star */}
            <svg
              viewBox="0 0 20 20"
              className="absolute inset-0 h-4 w-4 fill-stone-200"
            >
              <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
            </svg>
            {/* filled star (clipped) */}
            <svg
              viewBox="0 0 20 20"
              className="absolute inset-0 h-4 w-4 fill-amber-500"
              style={{ clipPath: `inset(0 ${100 - fill}% 0 0)` }}
            >
              <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
            </svg>
          </span>
        );
      })}
    </div>
  );
};

const ProductCard = ({ product }) => {
  const { title, price, description, category, image, rating } = product;
  const { setCartItems } = useContext(MyStore);
  return (
    <article className="group flex w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
      {/* Image */}
      <div className="relative flex h-64 items-center justify-center bg-stone-50 p-6">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-medium capitalize text-stone-600 shadow-sm ring-1 ring-stone-200">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-stone-900">
          {title}
        </h3>

        <div className="flex items-center gap-2">
          <Stars rate={rating.rate} />
          <span className="text-sm font-medium text-stone-700">
            {rating.rate}
          </span>
          <span className="text-sm text-stone-400">
            ({rating.count} reviews)
          </span>
        </div>

        <p className="line-clamp-3 text-sm leading-relaxed text-stone-500">
          {description}
        </p>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between pt-3">
          <p className="text-2xl font-bold tracking-tight text-stone-900">
            ${price.toFixed(2)}
          </p>
          <button
            onClick={() => setCartItems((prev) => [...prev, product])}
            type="button"
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
};

// Default data so the card renders even without props
ProductCard.defaultProps = {
  product: {
    id: 1,
    title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 109.95,
    description:
      "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    rating: { rate: 3.9, count: 120 },
  },
};

export default ProductCard;
