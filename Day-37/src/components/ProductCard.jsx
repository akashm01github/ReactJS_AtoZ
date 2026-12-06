import React, { useContext } from "react";
import { Mystore } from "../context/MyContext";

const ProductCard = ({ product, isInCart }) => {
  const { setCartItems, incrementQuantity, decrementQuantity, cartItems } =
    useContext(Mystore);

  const { title, description, category, image, price, rating } = product;
  const addToCart = () => {
    setCartItems((prev) => [...prev, { ...product, quantity: 1 }]);
  };

  return (
    <div className="flex w-72 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Image */}
      <div className="flex h-56 items-center justify-center bg-gray-50 p-6">
        <img src={image} alt={title} className="h-full w-full object-contain" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="w-fit rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium capitalize text-gray-600">
          {category}
        </span>

        <h2 className="line-clamp-2 text-base font-semibold text-gray-900">
          {title}
        </h2>

        <p className="line-clamp-3 text-sm text-gray-500">{description}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-sm">
          <span className="text-amber-500">★</span>
          <span className="font-medium text-gray-800">{rating.rate}</span>
          <span className="text-gray-400">({rating.count} reviews)</span>
        </div>

        {/* Price + button */}
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-xl font-bold text-gray-900">${price}</span>
          {isInCart ? (
            <div className="flex items-center overflow-hidden rounded-lg border border-gray-300 bg-white">
              <button
                onClick={() => decrementQuantity(product.id)}
                className="flex h-9 w-9 items-center justify-center text-lg font-medium text-gray-700 transition hover:bg-gray-100 active:bg-gray-200"
              >
                −
              </button>

              <span className="flex h-9 min-w-8 items-center justify-center border-x border-gray-300 px-2 text-sm font-semibold text-gray-900">
                {isInCart.quantity}
              </span>

              <button
                onClick={() => incrementQuantity(product.id)}
                className="flex h-9 w-9 items-center justify-center text-lg font-medium text-gray-700 transition hover:bg-gray-100 active:bg-gray-200"
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={addToCart}
              className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
            >
              Add to cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
