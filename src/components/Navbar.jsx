import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-brand">
          <span className="brand-icon">🎓</span>
          CollegeConnect
        </NavLink>

        <div className="navbar-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/courses">
            Courses
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          {!user && (
            <NavLink to="/login">
              Login
            </NavLink>
          )}

          {user?.role === "student" && (
            <>
              <NavLink to="/student-dashboard">
                Dashboard
              </NavLink>

              <NavLink to="/shopping-cart">
                Shopping Cart
              </NavLink>

              <NavLink to="/student-schedule">
                My Schedule
              </NavLink>
            </>
          )}

          {user?.role === "teacher" && (
            <>
              <NavLink to="/teacher-dashboard">
                Dashboard
              </NavLink>

              <NavLink to="/add-course">
                Add Course
              </NavLink>
            </>
          )}

          {user && (
            <button
              type="button"
              className="navbar-logout"
              onClick={handleLogout}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;