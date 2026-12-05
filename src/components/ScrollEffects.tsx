import { useEffect, useRef } from "react";

const revealSelector = ".about-me, .what-content, .career-info-box, .work-image";
const headingSelector = ".about-me h3, .what-box h2, .career-section h2, .work-section h2, .contact-section h3, .techstack h2";
const allRevealSelectors = `${revealSelector}, ${headingSelector}`;

const ScrollEffects = () => {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let observer: IntersectionObserver | undefined;
    let additions: MutationObserver | undefined;
    const onPointerMove = (event: PointerEvent) => {
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);
    };

    if (!reduceMotion && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
      );

      const observeReveals = (node: ParentNode) => {
        const elements: Element[] = [];
        if (node instanceof Element && node.matches(allRevealSelectors)) elements.push(node);
        node.querySelectorAll(allRevealSelectors).forEach((element) => elements.push(element));
        elements.forEach((element) => {
          if (element.matches(headingSelector)) {
            element.classList.add("scroll-heading-wipe");
          } else {
            element.classList.add("scroll-reveal");
          }
          observer?.observe(element);
        });
      };

      observeReveals(document);
      additions = new MutationObserver((records) => {
        records.forEach((record) => {
          record.addedNodes.forEach((node) => {
            if (node instanceof Element) observeReveals(node);
          });
        });
      });
      additions.observe(document.body, { childList: true, subtree: true });

      if (finePointer) {
        document.body.classList.add("pointer-glow-enabled");
      }
      if (finePointer) window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    if (reduceMotion) {
      document.querySelectorAll(allRevealSelectors).forEach((element) => element.classList.add("is-visible"));
    }

    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollableHeight = root.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
        progressRef.current?.style.setProperty("--scroll-progress", `${Math.min(100, Math.max(0, progress))}%`);
        progressRef.current?.setAttribute("aria-valuenow", String(Math.round(progress)));
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      additions?.disconnect();
      observer?.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.body.classList.remove("pointer-glow-enabled");
    };
  }, []);

  return (
    <>
      <div className="pointer-glow" aria-hidden="true" />
      <div
        className="scroll-progress"
        role="progressbar"
        aria-label="Page scroll progress"
        ref={progressRef}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
      >
        <div className="scroll-progress-fill" />
      </div>
    </>
  );
};

export default ScrollEffects;
