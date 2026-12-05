import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { MdCheck, MdContentCopy, MdErrorOutline } from "react-icons/md";
import { useRef, useState } from "react";
import "./styles/Contact.css";

const emailAddress = "melvinmoses.dev@gmail.com";

const Contact = () => {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const statusTimer = useRef<number | undefined>(undefined);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => setCopyState("idle"), 2200);
  };

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <div className="contact-email-row">
              <p>
                <a href={`mailto:${emailAddress}`} data-cursor="disable">
                  {emailAddress}
                </a>
              </p>
              <button className={`copy-email-button${copyState === "copied" ? " is-copied" : ""}`} type="button" onClick={copyEmail}>
                {copyState === "copied" ? <MdCheck aria-hidden="true" /> : copyState === "error" ? <MdErrorOutline aria-hidden="true" /> : <MdContentCopy aria-hidden="true" />}
                <span>{copyState === "copied" ? "Copied" : copyState === "error" ? "Try again" : "Copy email"}</span>
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copyState === "copied" ? "Email address copied to clipboard" : copyState === "error" ? "Could not copy email address" : ""}
              </span>
            </div>
            <h4>Phone</h4>
            <p>
              <a href="tel:+919008028258" data-cursor="disable">
                +91-9008028258
              </a>
            </p>
            <h4>Location</h4>
            <p className="contact-location">Mysuru, Karnataka, India</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/melvinrider010"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/melvin-moses-6589ba381"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed & Developed <br /> by <span>Melvin S Moses</span>
            </h2>
            <h5>
              <MdCopyright /> {new Date().getFullYear()}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
