import { createContext } from "react";

const  MyStore = createContext();


export const MyContextProvider = ({children})=>{
    console.log("Context is Rendering.....")
    return <MyStore.Provider value={{}}>
        {children}
    </MyStore.Provider>
}