function About() {
  return (
    <div className="page-container">
      <section className="page-header">
        <p className="hero-label">ABOUT OUR APPLICATION</p>
        <h1>About CollegeConnect</h1>
        <p>Making college course registration easier.</p>
      </section>

      <section className="about-card">
        <h2>Our Purpose</h2>

        <p>
          CollegeConnect is a college course registration application
          designed to help students explore available courses and
          organize their academic schedules.
        </p>

        <h2>For Students</h2>

        <p>
          Students will be able to browse available courses,
          register for classes, and manage their schedules.
        </p>

        <h2>For Teachers</h2>

        <p>
          Teachers will be able to create, manage, and maintain
          course listings for students to explore.
        </p>
      </section>
    </div>
  );
}

export default About;