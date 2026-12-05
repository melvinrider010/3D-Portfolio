import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useEffect, useState } from "react";
import type { PointerEvent } from "react";
import { MdClose, MdSearch } from "react-icons/md";

gsap.registerPlugin(useGSAP);

const projectsData = [
  {
    num: "01",
    title: "Online Voting System",
    category: "Mobile & Security",
    tools: "Flutter, Dart, Firebase, MySQL, Authentication, User Management, Vote Tracking",
    preview: "voting" as const,
  },
  {
    num: "02",
    title: "Nandini Milk Delivery App",
    category: "Ordering & Delivery",
    tools: "Flutter, Dart, MySQL, Order Management, Backend Data Integration",
    preview: "delivery" as const,
  },
  {
    num: "03",
    title: "One Click Ticket Booking System",
    category: "Booking Platform",
    tools: "MySQL, SQL, DBMS, Relational Schema Design, Booking Workflows",
    preview: "booking" as const,
  },
  {
    num: "04",
    title: "Daily Quotes App",
    category: "Mobile App",
    tools: "Flutter, Dart, Responsive UI, Navigation, Animations, Dynamic Quote Management",
    preview: "quotes" as const,
  },
  {
    num: "05",
    title: "Internal College Software",
    category: "Private Institutional Work",
    tools: "ERP Systems, Database Management, MySQL, Reporting & Analytics, Operational Workflows",
    preview: "erp" as const,
  },
];

const Work = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredProjects = projectsData.filter((project) =>
    `${project.title} ${project.category} ${project.tools}`.toLowerCase().includes(normalizedSearch)
  );

  const handleCardPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--card-rotate-x", `${-offsetY * 3}deg`);
    event.currentTarget.style.setProperty("--card-rotate-y", `${offsetX * 3}deg`);
  };

  const resetCardPointer = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--card-rotate-x", "0deg");
    event.currentTarget.style.setProperty("--card-rotate-y", "0deg");
  };

  useEffect(() => {
    if (window.matchMedia("(max-width: 1024px)").matches) return;
    const workSection = document.getElementById("work");
    if (!workSection) return;

    const sectionObserver = new IntersectionObserver(
      ([entry]) => document.body.classList.toggle("work-is-active", entry.isIntersecting),
      { threshold: 0.05 }
    );
    sectionObserver.observe(workSection);

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("work-card-partial", entry.intersectionRatio < 0.96);
        });
      },
      { threshold: [0, 0.96, 1] }
    );
    workSection.querySelectorAll(".work-box").forEach((card) => cardObserver.observe(card));

    return () => {
      sectionObserver.disconnect();
      cardObserver.disconnect();
      workSection.querySelectorAll(".work-card-partial").forEach((card) => card.classList.remove("work-card-partial"));
      document.body.classList.remove("work-is-active");
    };
  }, [searchTerm]);

  useGSAP(() => {
    if (window.matchMedia("(max-width: 1024px)").matches || filteredProjects.length === 0) return;
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (!box || box.length === 0) return;
      const workContainer = document.querySelector(".work-container");
      if (!workContainer) return;
      const rectLeft = workContainer.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const style = window.getComputedStyle(box[0]);
      let padding: number = (parseFloat(style.paddingLeft) || 30) / 2;
      translateX = Math.max(0, rect.width * box.length - (rectLeft + parentWidth) + padding);
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, { dependencies: [searchTerm], revertOnUpdate: true });

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-tools">
          <div className="project-search" role="search">
            <label className="sr-only" htmlFor="project-search-input">Search projects by title, category, or technology</label>
            <MdSearch aria-hidden="true" />
            <input
              id="project-search-input"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search projects or tools"
              autoComplete="off"
              aria-controls="work-project-results"
            />
            <span className="search-count" aria-live="polite">
              {filteredProjects.length} {filteredProjects.length === 1 ? "match" : "matches"}
            </span>
            {searchTerm && (
              <button
                type="button"
                className="clear-project-search"
                aria-label="Clear project search"
                onClick={() => setSearchTerm("")}
              >
                <MdClose aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <div className="work-flex" id="work-project-results">
          {filteredProjects.map((project, index) => (
            <div
              className="work-box"
              key={index}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={resetCardPointer}
            >
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.num}</h3>
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools & Technologies</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                title={project.title}
                category={project.category}
                preview={project.preview}
              />
            </div>
          ))}
          {filteredProjects.length === 0 && (
            <p className="project-search-empty" role="status">No projects match “{searchTerm}”. Try a tool like Flutter, Laravel, or MySQL.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Work;
