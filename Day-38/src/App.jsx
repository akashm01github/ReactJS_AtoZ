import React, { useState } from "react";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MyRoutes from "./routes/MyRoutes";

const App = () => {
  const [toggle, setToggle] = useState("home");
  return (
    <div className="p-6 flex flex-col gap-6">
      <Nav setToggle={setToggle} />

      {/* <div>
        {toggle === "home" && <Home />}
        {toggle === "about" && <About />}
        {toggle === "contact" && <Contact />}
      </div> */}

      <MyRoutes/>
    </div>
  );
};

export default App;
