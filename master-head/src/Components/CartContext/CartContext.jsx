import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);
  const [userLoaded, setUserLoaded] = useState(false);


  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    setUser(storedUser ? JSON.parse(storedUser) : null);
    setUserLoaded(true);
  }, []);

  useEffect(() => {
    const syncUser = () => {
      const storedUser = localStorage.getItem("user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };
    window.addEventListener("storage", syncUser);
    return () => window.removeEventListener("storage", syncUser);
  }, []);

  useEffect(() => {
    if (!user) {
      setCart([]);
      setWishlist([]);
      return;
    }
    axios.get(`http://localhost:5298/api/Cart`)
      .then(res => setCart(res.data.data))
      .catch(() => setCart([]));

    axios.get(`http://localhost:5298/api/Wishlist`)
      .then(res => setWishlist(res.data.data))
      .catch(() => setWishlist([]));
  }, [user]);


  return (
    <CartContext.Provider value={{
      cart, setCart, wishlist, setWishlist, user, setUser, userLoaded
    }}>
      {children}
    </CartContext.Provider>
  );
}