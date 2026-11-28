import { NavLink } from "react-router-dom";

function Navbar() {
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

          <NavLink to="/add-course">
            Add Course
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;