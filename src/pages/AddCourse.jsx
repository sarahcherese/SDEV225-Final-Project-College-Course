function AddCourse() {
  return (
    <div className="page-container">
      <section className="page-header">
        <p className="hero-label">COURSE MANAGEMENT</p>
        <h1>Add a New Course</h1>
        <p>Enter the information below to create a course listing.</p>
      </section>

      <div className="form-card">
        <form>
          <div className="form-group">
            <label htmlFor="courseNumber">Course Number</label>
            <input
              type="text"
              id="courseNumber"
              placeholder="Example: SDEV 255"
            />
          </div>

          <div className="form-group">
            <label htmlFor="courseName">Course Name</label>
            <input
              type="text"
              id="courseName"
              placeholder="Enter course name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject Area</label>
            <input
              type="text"
              id="subject"
              placeholder="Example: Software Development"
            />
          </div>

          <div className="form-group">
            <label htmlFor="credits">Number of Credits</label>
            <input
              type="number"
              id="credits"
              placeholder="Example: 3"
              min="1"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Course Description</label>
            <textarea
              id="description"
              placeholder="Enter course description"
              rows="4"
            />
          </div>

          <button type="button" className="form-button">
            Add Course
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddCourse;