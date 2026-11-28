function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">YOUR ACADEMIC JOURNEY STARTS HERE</p>

          <h1>
            Find Your Next <span>Course.</span>
          </h1>

          <p className="hero-description">
            Explore college courses, discover new opportunities,
            and start planning your academic future with CollegeConnect.
          </p>

          <a href="/courses" className="hero-button">
            Explore Courses →
          </a>
        </div>
      </section>

      <section className="home-intro">
        <h2>Welcome to CollegeConnect</h2>

        <p>
          CollegeConnect makes it easier for students to explore
          available courses and plan their education.
        </p>
      </section>
    </div>
  );
}

export default Home;