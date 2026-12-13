import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [singleProductData, setSingleProductData] = useState({});

  // console.log(singleProductData);

  const getSingleProduct = async () => {
    const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
    setSingleProductData(res.data);
  };

  useEffect(() => {
    getSingleProduct();
  }, [id]);

  const { title, price, description, category, image, rating } =
    singleProductData;

  // Loading state (data is {} until the API responds)
  if (!title) {
    return (
      <div className="mx-auto grid max-w-6xl animate-pulse gap-10 px-4 py-12 md:grid-cols-2">
        <div className="h-72 rounded-3xl bg-gray-200" />
        <div className="space-y-5">
          <div className="h-6 w-28 rounded-full bg-gray-200" />
          <div className="h-10 w-3/4 rounded bg-gray-200" />
          <div className="h-5 w-1/3 rounded bg-gray-200" />
          <div className="h-12 w-1/4 rounded bg-gray-200" />
          <div className="h-24 rounded bg-gray-200" />
          <div className="h-14 rounded-xl bg-gray-200" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-gray-900"
        >
          ← Back to products
        </button>

        <div className="grid gap-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 md:grid-cols-2 md:gap-14 md:p-10">
          {/* Image */}
          <div className="flex items-center justify-center rounded-2xl bg-gray-50 p-6">
            <img
              src={image}
              alt={title}
              className="h-56 w-full max-w-xs object-contain mix-blend-multiply transition duration-500 hover:scale-105 md:h-72"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-600">
              {category}
            </span>

            <h1 className="mt-4 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
              {title}
            </h1>

            {/* Rating */}
            <div className="mt-4 flex items-center gap-3">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <svg
                    key={n}
                    viewBox="0 0 20 20"
                    className={`h-5 w-5 ${
                      n <= Math.round(rating?.rate || 0)
                        ? "fill-amber-400"
                        : "fill-gray-200"
                    }`}
                  >
                    <path d="M10 15.27 16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-900">
                {rating?.rate}
              </span>
              <span className="text-sm text-gray-400">
                ({rating?.count} reviews)
              </span>
            </div>

            <p className="mt-6 text-4xl font-extrabold text-gray-900">
              ${price}
            </p>

            <hr className="my-6 border-gray-100" />

            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Description
            </h2>
            <p className="mt-2 leading-relaxed text-gray-600">{description}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button className="flex-1 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 active:scale-95">
                Add to Cart
              </button>
              <button className="flex-1 rounded-xl border border-gray-200 px-6 py-3.5 font-semibold text-gray-900 transition hover:bg-gray-50 active:scale-95">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
