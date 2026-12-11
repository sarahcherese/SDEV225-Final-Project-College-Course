import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function TeacherDashboard() {
  const { user } = useAuth();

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
          <p>Create and manage course listings for students.</p>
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
    </div>
  );
}

export default TeacherDashboard;