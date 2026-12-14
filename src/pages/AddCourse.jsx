import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function AddCourse() {
  const { token } = useAuth();

  const [formData, setFormData] = useState({
    number: "",
    name: "",
    subject: "",
    credits: "",
    description: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://sdev225-final-project-backend.onrender.com/api/courses",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            credits: Number(formData.credits),
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Unable to create the course."
        );
      }

      setMessage("Course successfully added!");

      setFormData({
        number: "",
        name: "",
        subject: "",
        credits: "",
        description: "",
      });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-container">
      <section className="page-header">
        <p className="hero-label">COURSE MANAGEMENT</p>
        <h1>Add a New Course</h1>
        <p>Enter the information below to create a course listing.</p>
      </section>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="courseNumber">Course Number</label>
            <input
              type="text"
              id="courseNumber"
              name="number"
              value={formData.number}
              onChange={handleChange}
              placeholder="Example: SDEV 255"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="courseName">Course Name</label>
            <input
              type="text"
              id="courseName"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter course name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject Area</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Example: Software Development"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="credits">Number of Credits</label>
            <input
              type="number"
              id="credits"
              name="credits"
              value={formData.credits}
              onChange={handleChange}
              placeholder="Example: 3"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Course Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter course description"
              rows="4"
              required
            />
          </div>

          {message && <p className="login-success">{message}</p>}

          {error && <p className="login-error">{error}</p>}

          <button
            type="submit"
            className="form-button"
            disabled={loading}
          >
            {loading ? "Adding Course..." : "Add Course"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddCourse;