import React, { useEffect, useState } from "react";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import { MyContextProvider } from "./context/MyContext";
import axios from "axios";

const App = () => {
  const [count, setCount] = useState(0);

  const [toggle, setToggle] = useState(true);

  const [data, setData] = useState(null);

  const getData = async()=>{
    const res = await axios.get(`https://fakestoreapi.com/products`);

    setData(res.data);


  }

  console.log(data)

  useEffect(() => {
    console.log("App is Rendering...");
    getData()
  }, []);


  return (
    <div className="">
      <h1>Count - {count}</h1>
      <button onClick={()=>setCount(count+1)} className="bg-blue-600 px-5 py-1">Increment</button>
      <button onClick={()=>setToggle((prev)=>!prev)} className="bg-orange-500 px-5 py-1">Toggle</button>
      {
        toggle ? <Contact/>  :  <About/>
      }
    </div>
  );
};

export default App;
