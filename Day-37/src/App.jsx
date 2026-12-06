import React, { useContext, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";
import axios from "axios";
import ProductCard from "./components/ProductCard";
import { Mystore } from "./context/MyContext";

const App = () => {
  const [productsArr, setProductsArr] = useState([]);

  const { isCartOpen, cartItems } = useContext(Mystore);
  
  const getProducts = async () => {
    const res = await axios.get(`https://fakestoreapi.com/products`);
    setProductsArr(res.data);
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      {isCartOpen ? (
        <Cart />
      ) : (
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {productsArr.map((product) => {
              let isInCart = cartItems.find((item) => item.id === product.id);  
              return (
                <ProductCard
                  isInCart={isInCart}
                  key={product.id}
                  product={product}
                />
              );
            })}
          </div>
        </main>
      )}
    </div>
  );
};

export default App;
