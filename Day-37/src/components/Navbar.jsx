import React, { useContext } from "react";
import { Mystore } from "../context/MyContext";

const Navbar = () => {

  const {setisCartOpen} = useContext(Mystore);
  return (
    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 md:py-6 lg:px-8">
      <h1 className="text-2xl font-black tracking-tight text-green-950 sm:text-3xl">
        Logo
      </h1>

      <div className="flex items-center gap-2 sm:gap-4">
        <p onClick={()=>{setisCartOpen(false)}} className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-green-950 transition hover:bg-green-950/10 sm:text-base">
          Home
        </p>
        <p onClick={()=>{setisCartOpen(true)}} className="cursor-pointer rounded-full bg-green-950 px-4 py-2 text-sm font-semibold text-lime-300 transition hover:bg-green-900 sm:px-5 sm:text-base">
          Cart
        </p>
      </div>
    </div>
  );
};

export default Navbar;