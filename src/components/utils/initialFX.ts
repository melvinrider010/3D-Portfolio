import gsap from "gsap";
import { smoother } from "../Navbar";

function splitTextToSpans(selector: string | Element, type: "chars" | "words" = "chars") {
  const elements = typeof selector === "string" ? document.querySelectorAll(selector) : [selector];
  const allSpans: HTMLSpanElement[] = [];

  elements.forEach((el) => {
    const htmlEl = el as HTMLElement;
    if (htmlEl.dataset.splitted) return;
    htmlEl.dataset.splitted = "true";

    const text = htmlEl.innerText;
    htmlEl.innerHTML = "";
    if (type === "chars") {
      text.split("").forEach((char) => {
        const span = document.createElement("span");
        span.style.display = "inline-block";
        span.style.whiteSpace = char === " " ? "pre" : "normal";
        span.innerText = char;
        htmlEl.appendChild(span);
        allSpans.push(span);
      });
    } else {
      text.split(" ").forEach((word, idx) => {
        const span = document.createElement("span");
        span.style.display = "inline-block";
        span.innerText = word + (idx < text.split(" ").length - 1 ? " " : "");
        htmlEl.appendChild(span);
        allSpans.push(span);
      });
    }
  });

  return allSpans;
}

export function initialFX() {
  document.body.style.overflowY = "auto";
  if (smoother && typeof smoother.paused === "function") {
    smoother.paused(false);
  }
  const mainElem = document.getElementsByTagName("main")[0];
  if (mainElem) {
    mainElem.classList.add("main-active");
  }
  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 0.2,
  });

  try {
    const chars1 = splitTextToSpans(".landing-info h3, .landing-intro h2, .landing-intro h1");
    if (chars1.length) {
      gsap.fromTo(
        chars1,
        { opacity: 0, y: 80, filter: "blur(5px)" },
        {
          opacity: 1,
          duration: 1.2,
          filter: "blur(0px)",
          ease: "power3.inOut",
          y: 0,
          stagger: 0.025,
          delay: 0.2,
        }
      );
    }

    const chars2 = splitTextToSpans(".landing-h2-info");
    if (chars2.length) {
      gsap.fromTo(
        chars2,
        { opacity: 0, y: 80, filter: "blur(5px)" },
        {
          opacity: 1,
          duration: 1.2,
          filter: "blur(0px)",
          ease: "power3.inOut",
          y: 0,
          stagger: 0.025,
          delay: 0.2,
        }
      );
    }

    gsap.fromTo(
      ".landing-info-h2",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        duration: 1.2,
        ease: "power1.inOut",
        y: 0,
        delay: 0.4,
      }
    );

    gsap.fromTo(
      [".header", ".icons-section", ".nav-fade"],
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.2,
        ease: "power1.inOut",
        delay: 0.1,
      }
    );
  } catch (err) {
    console.warn("FX animation skipped:", err);
  }
}
