import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [message, setMessage] = useState("");

  const { user } = useAuth();
  const { cart, addToCart } = useCart();

  useEffect(() => {
    async function fetchCourses() {
      try {
        const response = await fetch(
          "https://sdev225-final-project-backend.onrender.com/api/courses"
        );

        if (!response.ok) {
          throw new Error("Unable to load courses.");
        }

        const data = await response.json();

        setCourses(Array.isArray(data) ? data : data.courses || []);
      } catch (err) {
        setError(err.message || "Something went wrong while loading courses.");
      } finally {
        setLoading(false);
      }
    }

    fetchCourses();
  }, []);

  function handleAddToCart(course) {
    addToCart(course);
    setMessage(`${course.name || course.courseName} added to your cart.`);
  }

  const filteredCourses = courses.filter((course) => {
    const name = course.name || course.courseName || "";
    const number = course.number || course.courseNumber || "";

    const search = searchTerm.toLowerCase();

    return (
      name.toLowerCase().includes(search) ||
      String(number).toLowerCase().includes(search)
    );
  });

  return (
    <div className="page-container">
      <section className="page-header">
        <p className="hero-label">EXPLORE YOUR OPTIONS</p>
        <h1>Available Courses</h1>
        <p>Discover courses and find your next learning opportunity.</p>
      </section>

      <div className="course-search">
        <input
          type="text"
          placeholder="Search by course name or number..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          aria-label="Search courses by name or number"
        />
      </div>

      {message && (
        <p className="success-message" role="status">
          {message}
        </p>
      )}

      {loading && <p>Loading courses...</p>}

      {error && <p className="login-error">{error}</p>}

      {!loading && !error && filteredCourses.length === 0 && (
        <p>
          {courses.length === 0
            ? "No courses are currently available."
            : "No courses match your search."}
        </p>
      )}

      {!loading && !error && filteredCourses.length > 0 && (
        <div className="course-grid">
          {filteredCourses.map((course, index) => {
            const courseId = course._id || course.id || course.number ||
              course.courseNumber || index;

            const alreadyAdded = cart.some(
              (item) =>
                (item._id || item.id || item.number || item.courseNumber) ===
                courseId
            );

            return (
              <div className="course-card" key={courseId}>
                <span className="course-subject">{course.subject}</span>

                <h2>{course.name || course.courseName}</h2>

                <p className="course-number">
                  {course.number || course.courseNumber}
                </p>

                <p>{course.description}</p>

                <div className="course-footer">
                  <span>{course.credits} Credits</span>

                  {user?.role === "student" && (
                    <button
                      type="button"
                      className="course-cart-button"
                      onClick={() => handleAddToCart(course)}
                      disabled={alreadyAdded}
                    >
                      {alreadyAdded ? "Already in Cart" : "Add to Cart"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Courses;