import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function StudentDashboard() {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <section className="page-header">
        <p className="hero-label">STUDENT PORTAL</p>
        <h1>Student Dashboard</h1>
        <p>Welcome, {user?.email}!</p>
      </section>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Explore Courses</h2>
          <p>Browse available college courses and discover new learning opportunities.</p>
          <Link to="/courses" className="hero-button">
            View Courses
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>My Schedule</h2>
          <p>View and manage your registered courses.</p>
          <p className="dashboard-note">Course registration will be available in a future update.</p>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;