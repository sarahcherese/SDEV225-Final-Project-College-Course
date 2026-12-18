import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function getCourseId(course) {
  return String(
    course.id ??
    course._id ??
    course.courseId ??
    course.number ??
    course.courseNumber
  );
}

function ShoppingCart() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const {
    cart,
    totalCredits,
    loading,
    error,
    removeFromCart,
    loadCart,
  } = useCart();

  const [removingId, setRemovingId] = useState(null);
  const [enrolling, setEnrolling] = useState(false);
  const [actionError, setActionError] = useState("");
  const [message, setMessage] = useState("");

  async function handleRemove(courseId) {
    setRemovingId(courseId);
    setActionError("");
    setMessage("");

    try {
      await removeFromCart(courseId);
      setMessage("Course removed from your shopping cart.");
    } catch (err) {
      setActionError(err.message);
    } finally {
      setRemovingId(null);
    }
  }

  async function handleEnroll() {
    setEnrolling(true);
    setActionError("");
    setMessage("");

    try {
      const response = await fetch(
        "https://sdev225-final-project-backend.onrender.com/api/schedule",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({}),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to enroll in courses.");
      }

      await loadCart();
      navigate("/student-schedule");
    } catch (err) {
      setActionError(err.message);
    } finally {
      setEnrolling(false);
    }
  }

  if (loading) {
    return <div className="page-container">Loading your shopping cart...</div>;
  }

  return (
    <div className="page-container">
      <h1>Shopping Cart</h1>

      <p>Review the courses you want to take.</p>

      {error && <p className="error-message">{error}</p>}
      {actionError && <p className="error-message">{actionError}</p>}
      {message && <p className="success-message">{message}</p>}

      {cart.length === 0 ? (
        <p>Your shopping cart is empty.</p>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((course) => {
              const courseId = getCourseId(course);

              return (
                <div className="cart-item" key={courseId}>
                  <div>
                    <h3>
                      {course.name || course.courseName || "Untitled Course"}
                    </h3>

                    <p>
                      Course Number:{" "}
                      {course.number || course.courseNumber || "N/A"}
                    </p>

                    <p>Credits: {course.credits ?? 0}</p>
                  </div>

                  <button
                    onClick={() => handleRemove(courseId)}
                    disabled={removingId === courseId || enrolling}
                  >
                    {removingId === courseId ? "Removing..." : "Remove"}
                  </button>
                </div>
              );
            })}
          </div>

          <button
            onClick={handleEnroll}
            disabled={enrolling || cart.length === 0}
          >
            {enrolling ? "Enrolling..." : "Enroll in All Courses"}
          </button>
        </>
      )}

      <div className="cart-total">
        <h3>Total Credits: {totalCredits}</h3>
      </div>
    </div>
  );
}

export default ShoppingCart;