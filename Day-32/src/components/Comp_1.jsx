import React, { useContext } from "react";
import { Comp_2 } from "./Comp_2";
import { MyStore } from "../context/MyContext";

const Comp_1 = () => {

  const [userName, setUserName] = useContext(MyStore);

  console.log(userName)

  return (
    <div>
      <h1>This is Componet-1</h1>
      <Comp_2 />
    </div>
  );
};

export default Comp_1;
