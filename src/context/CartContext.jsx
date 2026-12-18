import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

const API_URL =
  "https://sdev225-final-project-backend.onrender.com/api";

function getCourseId(course) {
  return String(
    course.id ?? course._id ?? course.number ?? course.courseNumber
  );
}

export function CartProvider({ children }) {
  const { user, token } = useAuth();

  const [cart, setCart] = useState([]);
  const [totalCredits, setTotalCredits] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadCart() {
    if (!token || user?.role !== "student") {
      setCart([]);
      setTotalCredits(0);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load shopping cart.");
      }

      setCart(data.cart || []);
      setTotalCredits(Number(data.totalCredits || 0));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCart();
  }, [token, user?.role]);

  async function addToCart(course) {
    const courseId = getCourseId(course);

    const response = await fetch(`${API_URL}/cart`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ courseId }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to add course to cart.");
    }

    setCart(data.cart || []);
    setTotalCredits(Number(data.totalCredits || 0));

    return data;
  }

  async function removeFromCart(courseId) {
    const response = await fetch(
      `${API_URL}/cart/${encodeURIComponent(courseId)}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to remove course.");
    }

    setCart(data.cart || []);
    setTotalCredits(Number(data.totalCredits || 0));

    return data;
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        totalCredits,
        loading,
        error,
        addToCart,
        removeFromCart,
        loadCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}