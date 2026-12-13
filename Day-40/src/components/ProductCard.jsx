import React from "react";
import { useNavigate } from "react-router";

const Stars = ({ rate }) => {
  const rounded = Math.round(rate * 2) / 2;
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = rounded >= i ? 100 : rounded >= i - 0.5 ? 50 : 0;
        return (
          <span key={i} className="relative inline-block h-4 w-4">
            <svg
              viewBox="0 0 20 20"
              className="absolute inset-0 h-4 w-4 fill-stone-300"
            >
              <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
            </svg>
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill}%` }}
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4 fill-amber-500">
                <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
              </svg>
            </span>
          </span>
        );
      })}
    </span>
  );
};

const ProductCard = ({ product }) => {
  if (!product) return null;

  const { title, price, description, category, image, rating } = product;

  const navigate = useNavigate();

  return (
    <article
      onClick={() => navigate(`/detail/${product.id}`)}
      className="group flex w-full max-w-sm flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm focus-within:ring-2 focus-within:ring-indigo-600"
    >
      <div className="relative flex h-64 items-center justify-center bg-stone-50 p-6">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-medium capitalize text-stone-700 ring-1 ring-stone-200">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-stone-900">
          {title}
        </h3>

        {rating && (
          <div className="flex items-center gap-2 text-sm text-stone-600">
            <Stars rate={rating.rate} />
            <span className="font-medium text-stone-800">{rating.rate}</span>
            <span className="text-stone-500">({rating.count} reviews)</span>
          </div>
        )}

        <p className="line-clamp-3 text-sm leading-relaxed text-stone-600">
          {description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-2xl font-bold text-stone-900">
            ${Number(price).toFixed(2)}
          </span>
          <button
            type="button"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
