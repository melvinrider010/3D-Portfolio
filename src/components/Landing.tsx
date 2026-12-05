import { useEffect, useState, PropsWithChildren } from "react";
import "./styles/Landing.css";

const roles = ["Software Developer", "ERP Architect", "Flutter Developer", "Backend Developer"];

const Landing = ({ children }: PropsWithChildren) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              MELVIN S MOSES
            </h1>
          </div>
          <div className="landing-info">
            <h3>A Dedicated</h3>
            <h2 className="landing-info-h2">
              <span key={roleIndex} className="landing-role-text">
                {roles[roleIndex]}
              </span>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
