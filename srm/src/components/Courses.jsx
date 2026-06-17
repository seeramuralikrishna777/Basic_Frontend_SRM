function Courses() {
  return (
    <div className="courses">
      <h1>Our Courses</h1>

      <div className="course-container">
        <div className="course-card">
          <h3>MongoDB</h3>
          <p>Learn NoSQL database concepts and operations.</p>
        </div>

        <div className="course-card">
          <h3>Express.js</h3>
          <p>Create powerful backend APIs.</p>
        </div>

        <div className="course-card">
          <h3>React.js</h3>
          <p>Build modern and responsive user interfaces.</p>
        </div>

        <div className="course-card">
          <h3>Node.js</h3>
          <p>Develop scalable server-side applications.</p>
        </div>
      </div>
    </div>
  );
}

export default Courses;