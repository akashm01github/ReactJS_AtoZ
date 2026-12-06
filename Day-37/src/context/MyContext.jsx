import { createContext, useState } from "react";

export const Mystore = createContext();

export const MyContextProvider = ({ children }) => {
  const [isCartOpen, setisCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const incrementQuantity = (id) => {
    setCartItems((cartItem) => {
      return cartItem.map((val) => {
        return val.id == id ? { ...val, quantity: val.quantity + 1 } : val;
      });
    });
  };

  const decrementQuantity = (id) => {
    setCartItems((cartItem) => {
      return cartItem
        .map((val) => {
          return val.id == id ? { ...val, quantity: val.quantity - 1 } : val;
        })
        .filter((item) => item.quantity > 0);
    });
  };


  const removeCart = (id)=>{
    setCartItems((prev)=>{
        return prev.filter((item)=>item.id !== id)
    })
  }

  return (
    <Mystore.Provider
      value={{
        isCartOpen,
        setisCartOpen,
        cartItems,
        setCartItems,
        incrementQuantity,
        decrementQuantity,
        removeCart
      }}
    >
      {children}
    </Mystore.Provider>
  );
};
