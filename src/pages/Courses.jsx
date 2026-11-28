function Courses() {
  const courses = [
    {
      number: "SDEV 255",
      name: "Web Application Development",
      subject: "Software Development",
      credits: 3,
      description: "Learn to develop modern web applications."
    },
    {
      number: "SDEV 140",
      name: "Introduction to Software Development",
      subject: "Software Development",
      credits: 3,
      description: "Explore programming concepts and software development."
    },
    {
      number: "MATH 136",
      name: "College Algebra",
      subject: "Mathematics",
      credits: 3,
      description: "Study algebraic concepts and mathematical problem solving."
    }
  ];

  return (
    <div className="page-container">
      <section className="page-header">
        <p className="hero-label">EXPLORE YOUR OPTIONS</p>
        <h1>Available Courses</h1>
        <p>Discover courses and find your next learning opportunity.</p>
      </section>

      <div className="course-grid">
        {courses.map((course) => (
          <div className="course-card" key={course.number}>
            <span className="course-subject">{course.subject}</span>

            <h2>{course.name}</h2>

            <p className="course-number">{course.number}</p>

            <p>{course.description}</p>

            <div className="course-footer">
              <span>{course.credits} Credits</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;