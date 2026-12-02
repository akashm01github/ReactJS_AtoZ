import React, { useContext } from "react";
import { MyStore } from "../context/MyWebsite";

const Navbar = () => {
  const { setIsCartOpen } = useContext(MyStore);

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-indigo-600">Logo</h1>

      <div className="flex items-center gap-6">
        <p
          onClick={() => setIsCartOpen(false)}
          className="cursor-pointer font-medium text-gray-700 hover:text-indigo-600 transition-colors"
        >
          Home
        </p>
        <p
          onClick={() => setIsCartOpen(true)}
          className="cursor-pointer font-medium text-gray-700 hover:text-indigo-600 transition-colors"
        >
          Cart
        </p>
      </div>
    </nav>
  );
};

export default Navbar;
