import { useCart } from "../context/CartContext";

function ShoppingCart() {
  const { cart, removeFromCart } = useCart();

  return (
    <div className="page-container">
      <section className="page-header">
        <p className="hero-label">YOUR SELECTED COURSES</p>
        <h1>Shopping Cart</h1>
        <p>Review your selected courses and remove any you no longer want.</p>
      </section>

      {cart.length === 0 ? (
        <p>Your shopping cart is currently empty. Explore the available courses to get started!</p>
      ) : (
        <>
          <p className="cart-count">
            {cart.length} {cart.length === 1 ? "course" : "courses"} selected
          </p>

          <div className="course-grid">
            {cart.map((course, index) => {
              const courseId = course._id || course.id;

              return (
                <div
                  className="course-card"
                  key={courseId || index}
                >
                  <span className="course-subject">{course.subject}</span>

                  <h2>{course.name || course.courseName}</h2>

                  <p className="course-number">
                    {course.number || course.courseNumber}
                  </p>

                  <p>{course.description}</p>

                  <div className="course-footer">
                    <span>{course.credits} Credits</span>

                    <button
                      type="button"
                      className="course-remove-button"
                      onClick={() => removeFromCart(courseId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default ShoppingCart;