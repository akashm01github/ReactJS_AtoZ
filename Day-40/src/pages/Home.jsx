import axios from "axios";
import React, { useContext, useEffect } from "react";
import { MyStore } from "../context/MyAppContext";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const { productsData, setProductsData } = useContext(MyStore);

  const getProductsData = async () => {
    const res = await axios.get(`https://fakestoreapi.com/products`);

    setProductsData(res.data);
  };

  useEffect(() => {
    getProductsData();
  }, []);

  // console.log(productsData)

  return (
    <main className="min-h-screen bg-stone-100">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-xl font-semibold text-stone-900">
          All products
        </h2>

        {productsData.length === 0 ? (
          <p className="py-20 text-center text-stone-500">
            Loading products....
          </p>
        ) : (
          <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {productsData.map((val) => {
              return <ProductCard key={val.id} product={val} />;
            })}
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;
