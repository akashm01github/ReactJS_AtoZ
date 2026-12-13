import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 md:px-12">
      <h1 className="text-2xl font-bold text-indigo-600">Logo</h1>

      <div className="flex items-center gap-8 text-slate-600">
        <NavLink to={"/"} className="cursor-pointer hover:text-indigo-600">
          Home
        </NavLink>
        <NavLink to={"/about"} className="cursor-pointer hover:text-indigo-600">
          About
        </NavLink>
        <NavLink
          to={"/products"}
          className="cursor-pointer hover:text-indigo-600"
        >
          Products
        </NavLink>
      </div>

      <button className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700">
        Login
      </button>
    </div>
  );
};

export default Navbar;
