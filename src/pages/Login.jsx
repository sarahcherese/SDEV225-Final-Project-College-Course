import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://sdev225-final-project-backend.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || "Invalid email or password.");
      }

      if (!data.token || !data.user) {
        throw new Error("The server returned an unexpected response.");
      }

      login(data.user, data.token);

      if (data.user.role === "teacher") {
        navigate("/teacher-dashboard");
      } else if (data.user.role === "student") {
        navigate("/student-dashboard");
      } else {
        throw new Error("Your account has an unrecognized role.");
      }
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to the server. Please try again."
          : err.message
      );
    } finally {
      setLoading(false);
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

          <button
            type="submit"
            className="form-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="login-demo">
          Demo testing accounts:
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