import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projectsData = [
  {
    num: "01",
    title: "AI Online Voting System",
    category: "Mobile & Security",
    tools: "Flutter, Firebase, REST APIs, MySQL, Role-based Access Control",
    image: "/images/react.webp",
  },
  {
    num: "02",
    title: "Nandini Milk Order System",
    category: "E-Commerce & Orders",
    tools: "Flutter, MySQL, Database Normalization, Order Processing, CRUD",
    image: "/images/node.webp",
  },
  {
    num: "03",
    title: "One Click Ticket Booking",
    category: "Database Architecture",
    tools: "MySQL, Relational Schema Design, Indexing, Query Optimization",
    image: "/images/next.webp",
  },
  {
    num: "04",
    title: "Daily Quotes Application",
    category: "Mobile App",
    tools: "Flutter, Firebase, REST API Integration, JSON Parsing",
    image: "/images/javascript.webp",
  },
  {
    num: "05",
    title: "Institutional ERP Database",
    category: "Enterprise System",
    tools: "MySQL, Stored Procedures, Data Auditing, Automated Reporting",
    image: "/images/express.webp",
  },
];

const Work = () => {
  useGSAP(() => {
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

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projectsData.map((project, index) => (
            <div className="work-box" key={index}>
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
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
