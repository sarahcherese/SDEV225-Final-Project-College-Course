import { useCart } from "../context/CartContext";

function StudentSchedule() {
  const { cart } = useCart();

  const totalCredits = cart.reduce(
    (total, course) => total + Number(course.credits || 0),
    0
  );

  return (
    <div className="page-container">
      <section className="page-header">
        <p className="hero-label">YOUR ACADEMIC PLAN</p>
        <h1>My Schedule</h1>
        <p>View the courses you've selected for your schedule.</p>
      </section>

      {cart.length === 0 ? (
        <p>
          You haven't selected any courses yet. Visit the course catalog to
          explore your options.
        </p>
      ) : (
        <>
          <div className="schedule-summary">
            <h2>Schedule Summary</h2>
            <p>Selected Courses: {cart.length}</p>
            <p>Total Credits: {totalCredits}</p>
          </div>

          <div className="course-grid">
            {cart.map((course, index) => (
              <div
                className="course-card"
                key={course._id || course.id || index}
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
        </>
      )}
    </div>
  );
}

export default StudentSchedule;