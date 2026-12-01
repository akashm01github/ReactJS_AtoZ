import React, { useContext } from "react";
import Comp_3 from "./Comp_3";
import { MyStore } from "../context/MyContext";

export const Comp_2 = () => {
  const [userName, setUserName] = useContext(MyStore);
  console.log(userName)
  return (
    <div>
      <h1>This is Component-2</h1>
      <Comp_3 />
    </div>
  );
};
