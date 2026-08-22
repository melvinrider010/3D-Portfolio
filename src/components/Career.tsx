import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Flutter Developer Intern</h4>
                <h5>Pincline Labs Private Limited</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Built cross-platform Flutter applications integrated with REST APIs and Firebase backend services. Designed and optimized SQL-based backend logic to reduce data retrieval latency.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Master of Computer Applications (MCA)</h4>
                <h5>St. Philomena's College, Mysore</h5>
              </div>
              <h3>2025 - PRESENT</h3>
            </div>
            <p>
              Pursuing MCA degree with specialization in Database Systems, Data Engineering, and Enterprise Application Development. Current CGPA: 8.2.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>ERP Project Manager</h4>
                <h5>St. Philomena's College, Mysore</h5>
              </div>
              <h3>2024 - 2025</h3>
            </div>
            <p>
              Administered institutional ERP databases across academic and administrative departments. Authored automated SQL operational reports for institutional decision-making.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Web Developer</h4>
                <h5>Self-Employed</h5>
              </div>
              <h3>2023 - PRESENT</h3>
            </div>
            <p>
              Architected relational database schemas and developed dynamic PHP/MySQL web applications for educational and commercial clients.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Applications (BCA)</h4>
                <h5>SJCE College, Mysore</h5>
              </div>
              <h3>2021 - 2024</h3>
            </div>
            <p>
              Graduated with BCA degree (CGPA: 8.9), building a strong foundation in Database Management Systems, SQL, Software Engineering, and Object-Oriented Programming.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Career;
