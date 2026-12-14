import { createContext, useState } from "react";

export const MyAuth = createContext();

export const MyAuthContextProvider = ({ children }) => {
  const [registerData, setRegisterData] = useState(
    JSON.parse(localStorage.getItem("registeredUser")) || [],
  );

  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser")),
  );

  console.log(loggedInUser);

  return (
    <MyAuth.Provider
      value={{ registerData, setRegisterData, loggedInUser, setLoggedInUser }}
    >
      {children}
    </MyAuth.Provider>
  );
};
