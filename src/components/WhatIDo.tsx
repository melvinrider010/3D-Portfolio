import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const specialties = [
  {
    title: "SQL & DATABASE DEVELOPMENT",
    focus: "Databases & Data",
    description:
      "Organizing application data with SQL and database fundamentals. My experience includes MySQL, MongoDB, Firebase, and Firestore, along with database management, data validation, and dependable records for institutional and mobile systems.",
    skills: ["SQL", "MySQL", "MongoDB", "Firebase", "Firestore", "DBMS", "Database Management", "Data Validation"],
  },
  {
    title: "API & BACKEND DEVELOPMENT",
    focus: "Application Connectivity",
    description:
      "Connecting mobile and web applications to backend services. I integrate REST APIs, handle JSON data, work with Firebase services, test endpoints with Postman, and debug client-server issues.",
    skills: ["PHP", "Laravel", "REST APIs", "JSON", "Postman", "Firebase", "Authentication", "MVC", "Git & GitHub"],
  },
  {
    title: "ERP & INSTITUTIONAL SYSTEMS",
    focus: "Campus Operations",
    description:
      "Designing and maintaining ERP workflows and internal software for college operations. I support departmental processes, institutional records, system monitoring, and operational reports for data-informed decisions.",
    skills: ["ERP Systems", "Workflow Design", "Internal Software", "Database Management", "Reporting", "Analytics", "Data Validation"],
  },
  {
    title: "CROSS-PLATFORM MOBILE APPS",
    focus: "Flutter & Android",
    description:
      "Building mobile applications with Flutter and Dart for ordering, voting, and daily content. My work includes responsive interfaces, navigation, API and Firebase integration, feature development, debugging, and performance improvements.",
    skills: ["Flutter", "Dart", "Android", "Android Studio", "Firebase", "Firestore", "REST APIs", "JSON", "State Management"],
  },
  {
    title: "WEB DEVELOPMENT & UI/UX",
    focus: "Responsive Web Experiences",
    description:
      "Creating responsive websites and software interfaces for clients and organizations. I use modern web fundamentals, Bootstrap, and PHP, with attention to clear UI/UX and website performance.",
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "Laravel", "Metronic", "Responsive UI", "UI/UX", "Performance Optimization"],
  },
];

const WhatIDo = () => {
  const containerRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!ScrollTrigger.isTouch) return;
    const handlers = new Map<HTMLElement, () => void>();
    containerRef.current.forEach((container) => {
      if (!container) return;
      const handler = () => handleClick(container);
      handlers.set(container, handler);
      container.addEventListener("click", handler);
    });
    return () => {
      handlers.forEach((handler, container) => container.removeEventListener("click", handler));
    };
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in" aria-label="Areas of expertise">
          <div className="what-border2" aria-hidden="true">
            <svg width="100%">
              <line x1="0" y1="0" x2="0" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7" />
              <line x1="100%" y1="0" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7" />
            </svg>
          </div>
          {specialties.map((specialty, index) => (
            <article
              className={`what-content${index === 0 ? " what-content-active" : ""}`}
              key={specialty.title}
              ref={(element) => { containerRef.current[index] = element; }}
              tabIndex={0}
              aria-label={`${specialty.title}: ${specialty.focus}`}
            >
              <div className="what-border1" aria-hidden="true">
                <svg height="100%">
                  <line x1="0" y1="0" x2="100%" y2="0" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
                  <line x1="0" y1="100%" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
                </svg>
              </div>
              <div className="what-corner" aria-hidden="true" />
              <div className="what-content-in">
                <h3>{specialty.title}</h3>
                <h4>{specialty.focus}</h4>
                <p>{specialty.description}</p>
                <h5>Skillset & tools</h5>
                <div className="what-content-flex">
                  {specialty.skills.map((skill) => <span className="what-tags" key={skill}>{skill}</span>)}
                </div>
                <div className="what-arrow" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLElement) {
  const isOpening = !container.classList.contains("what-content-active");
  container.parentElement?.querySelectorAll(".what-content").forEach((sibling) => {
    sibling.classList.remove("what-content-active", "what-sibling");
    if (sibling !== container && isOpening) sibling.classList.add("what-sibling");
  });
  if (isOpening) container.classList.add("what-content-active");
}
