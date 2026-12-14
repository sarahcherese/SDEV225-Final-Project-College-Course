import { useEffect, useState } from "react";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <div className="page-container">
      <section className="page-header">
        <p className="hero-label">EXPLORE YOUR OPTIONS</p>
        <h1>Available Courses</h1>
        <p>Discover courses and find your next learning opportunity.</p>
      </section>

      {loading && <p>Loading courses...</p>}

      {error && <p className="login-error">{error}</p>}

      {!loading && !error && courses.length === 0 && (
        <p>No courses are currently available.</p>
      )}

      {!loading && !error && courses.length > 0 && (
        <div className="course-grid">
          {courses.map((course, index) => (
            <div
              className="course-card"
              key={course._id || course.id || course.number || course.courseNumber || index}
            >
              <span className="course-subject">{course.subject}</span>

              <h2>{course.name || course.courseName}</h2>

              <p className="course-number">
                {course.number || course.courseNumber}
              </p>

              <p>{course.description}</p>

              <div className="course-footer">
                <span>{course.credits} Credits</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Courses;