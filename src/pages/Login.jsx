import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    setError("");

    // Temporary demonstration login.
    // This will be replaced with backend authentication.

    if (email === "teacher@example.com" && password === "password123") {
      login({
        email,
        role: "teacher",
      });

      navigate("/teacher-dashboard");
    } else if (email === "student@example.com" && password === "password123") {
      login({
        email,
        role: "student",
      });

      navigate("/student-dashboard");
    } else {
      setError("Invalid email or password.");
    }
  }

  return (
    <div className="page-container">
      <section className="page-header">
        <p className="hero-label">WELCOME BACK</p>
        <h1>Login to CollegeConnect</h1>
        <p>Sign in to access your CollegeConnect account.</p>
      </section>

      <div className="form-card login-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="form-button">
            Login
          </button>
        </form>

        <p className="login-demo">
          Temporary testing accounts:
          <br />
          Teacher: teacher@example.com
          <br />
          Student: student@example.com
          <br />
          Password: password123
        </p>
      </div>
    </div>
  );
}

export default Login;