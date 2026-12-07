import React from "react";
import { NavLink } from "react-router";

const Nav = ({ setToggle }) => {
  return (
    <div className="flex justify-between p-6 border rounded-2xl ">
      <h1 className="text-xl font-black">Logo</h1>

      <div className="flex gap-10">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"/contact"}>Contact</NavLink>
      </div>
    </div>
  );
};

export default Nav;
