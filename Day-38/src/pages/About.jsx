import React from "react";
import { Outlet, useNavigate } from "react-router";

const About = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1 className="text-3xl text-pink-400 font-black flex justify-center">
        This is About Page.
      </h1>
      <button onClick={()=>navigate("/about/details")}>Show The Details</button>
      <Outlet/>
    </div>
  );
};

export default About;
