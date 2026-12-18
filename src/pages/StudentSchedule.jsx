import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const API_URL =
  "https://sdev225-final-project-backend.onrender.com/api";

function getCourseId(course) {
  return String(
    course.id ??
    course._id ??
    course.courseId ??
    course.number ??
    course.courseNumber
  );
}

function StudentSchedule() {
  const { token } = useAuth();

  const [schedule, setSchedule] = useState([]);
  const [totalCredits, setTotalCredits] = useState(0);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [error, setError] = useState("");

  async function loadSchedule() {
    if (!token) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/schedule`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load schedule.");
      }

      setSchedule(data.schedule || data.enrolledCourses || []);
      setTotalCredits(Number(data.totalCredits || 0));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSchedule();
  }, [token]);

  async function handleDropCourse(courseId) {
    setActionLoading(courseId);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/schedule/${encodeURIComponent(courseId)}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to drop course.");
      }

      setSchedule(data.schedule || data.enrolledCourses || []);
      setTotalCredits(Number(data.totalCredits || 0));
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(null);
    }
  }

  if (loading) {
    return <div className="container">Loading your schedule...</div>;
  }

  return (
    <div className="container">
      <h1>My Schedule</h1>

      <p>
        **Total Credits:** {totalCredits}
      </p>

      {error && <p className="error-message">{error}</p>}

      {schedule.length === 0 ? (
        <p>You are not enrolled in any courses yet.</p>
      ) : (
        <div className="course-list">
          {schedule.map((course) => {
            const courseId = getCourseId(course);

            return (
              <div className="course-card" key={courseId}>
                <h3>{course.name || course.courseName}</h3>
                <p>
                  Course Number:{" "}
                  {course.number || course.courseNumber}
                </p>
                <p>Subject: {course.subject}</p>
                <p>Credits: {course.credits}</p>

                <button
                  onClick={() => handleDropCourse(courseId)}
                  disabled={actionLoading === courseId}
                >
                  {actionLoading === courseId
                    ? "Dropping..."
                    : "Drop Course"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default StudentSchedule;