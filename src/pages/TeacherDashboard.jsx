import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API_URL =
  "https://sdev225-final-project-backend.onrender.com/api/courses";

function TeacherDashboard() {
  const { user, token } = useAuth();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingCourse, setEditingCourse] = useState(null);
  const [saving, setSaving] = useState(false);

  async function fetchCourses() {
    try {
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load courses.");
      }

      const data = await response.json();
      setCourses(Array.isArray(data) ? data : data.courses || []);
    } catch (err) {
      setError(err.message || "Unable to load courses.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCourses();
  }, []);

  function handleEdit(course) {
    setMessage("");
    setError("");

    setEditingCourse({
      ...course,
      number: course.number || course.courseNumber || "",
      name: course.name || course.courseName || "",
      credits: String(course.credits),
    });
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setEditingCourse((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleUpdate(event) {
    event.preventDefault();

    const courseId = editingCourse._id || editingCourse.id;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/${courseId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          number: editingCourse.number,
          name: editingCourse.name,
          subject: editingCourse.subject,
          credits: Number(editingCourse.credits),
          description: editingCourse.description,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || data.message || "Unable to update course.");
      }

      setEditingCourse(null);
      setMessage("Course successfully updated!");
      await fetchCourses();
    } catch (err) {
      setError(err.message || "Unable to update course.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(course) {
    const courseId = course._id || course.id;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${course.name || course.courseName}?`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/${courseId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || data.message || "Unable to delete course.");
      }

      setMessage("Course successfully deleted!");

      if (editingCourse && (editingCourse._id || editingCourse.id) === courseId) {
        setEditingCourse(null);
      }

      await fetchCourses();
    } catch (err) {
      setError(err.message || "Unable to delete course.");
    }
  }

  return (
    <div className="page-container">
      <section className="page-header">
        <p className="hero-label">TEACHER PORTAL</p>
        <h1>Teacher Dashboard</h1>
        <p>Welcome, {user?.email}!</p>
      </section>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Manage Courses</h2>
          <p>Create, edit, and delete course listings for students.</p>
          <Link to="/add-course" className="hero-button">
            Add a Course
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>View Courses</h2>
          <p>Review the courses currently listed in CollegeConnect.</p>
          <Link to="/courses" className="hero-button">
            View Courses
          </Link>
        </div>
      </div>

      <section className="teacher-course-management">
        <h2>Course Management</h2>
        <p>Manage the courses currently available in CollegeConnect.</p>

        {message && <p className="login-success">{message}</p>}
        {error && <p className="login-error">{error}</p>}

        {loading && <p>Loading courses...</p>}

        {!loading && !error && courses.length === 0 && (
          <p>No courses are currently available.</p>
        )}

        <div className="course-grid">
          {courses.map((course, index) => (
            <div
              className="dashboard-card"
              key={course._id || course.id || index}
            >
              <span className="course-subject">{course.subject}</span>

              <h3>{course.name || course.courseName}</h3>

              <p className="course-number">
                {course.number || course.courseNumber}
              </p>

              <p>{course.description}</p>

              <p>{course.credits} Credits</p>

              <div className="course-management-actions">
                <button
                  type="button"
                  className="form-button"
                  onClick={() => handleEdit(course)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="form-button"
                  onClick={() => handleDelete(course)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {editingCourse && (
        <section className="form-card edit-course-card">
          <h2>Edit Course</h2>

          <form onSubmit={handleUpdate}>
            <div className="form-group">
              <label htmlFor="edit-number">Course Number</label>
              <input
                id="edit-number"
                name="number"
                value={editingCourse.number}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-name">Course Name</label>
              <input
                id="edit-name"
                name="name"
                value={editingCourse.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-subject">Subject Area</label>
              <input
                id="edit-subject"
                name="subject"
                value={editingCourse.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-credits">Number of Credits</label>
              <input
                id="edit-credits"
                name="credits"
                type="number"
                min="1"
                value={editingCourse.credits}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-description">Course Description</label>
              <textarea
                id="edit-description"
                name="description"
                rows="4"
                value={editingCourse.description}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="form-button"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              className="form-button"
              onClick={() => setEditingCourse(null)}
            >
              Cancel
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

export default TeacherDashboard;