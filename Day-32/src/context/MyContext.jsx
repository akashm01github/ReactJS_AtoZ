import { createContext, useState } from "react";

export const MyStore = createContext();

export const ContextProvider = ({ children }) => {
  const [userName, setUserName] = useState("Akash");
  return (
    <MyStore.Provider value={[userName, setUserName]}>
      {children}
    </MyStore.Provider>
  );
};
