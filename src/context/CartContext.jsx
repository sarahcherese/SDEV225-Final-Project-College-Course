import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();

  const cartKey = user
    ? user._id || user.id || user.email
    : "guest";

  const [carts, setCarts] = useState(() => {
    const savedCarts = localStorage.getItem("collegeConnectCarts");
    return savedCarts ? JSON.parse(savedCarts) : {};
  });

  const cart = carts[cartKey] || [];

  useEffect(() => {
    localStorage.setItem("collegeConnectCarts", JSON.stringify(carts));
  }, [carts]);

  function addToCart(course) {
    setCarts((currentCarts) => {
      const currentCart = currentCarts[cartKey] || [];
      const courseId = course._id || course.id;

      const alreadyAdded = currentCart.some(
        (item) => (item._id || item.id) === courseId
      );

      if (alreadyAdded) {
        return currentCarts;
      }

      return {
        ...currentCarts,
        [cartKey]: [...currentCart, course],
      };
    });
  }

  function removeFromCart(courseId) {
    setCarts((currentCarts) => ({
      ...currentCarts,
      [cartKey]: (currentCarts[cartKey] || []).filter(
        (course) => (course._id || course.id) !== courseId
      ),
    }));
  }

  function clearCart() {
    setCarts((currentCarts) => ({
      ...currentCarts,
      [cartKey]: [],
    }));
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}