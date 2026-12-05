import { useEffect, useRef } from "react";

type DustNameRevealProps = {
  onRevealComplete: () => void;
  duration?: number;
};

type DustParticle = {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  size: number;
  phase: number;
  delay: number;
  drift: number;
};

const DustNameReveal = ({ onRevealComplete, duration = 6200 }: DustNameRevealProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const revealCallback = useRef(onRevealComplete);

  useEffect(() => {
    revealCallback.current = onRevealComplete;
  }, [onRevealComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particles: DustParticle[] = [];
    const ambient = Array.from({ length: 100 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 1.6 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.000035 + 0.00001,
    }));
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let startTime = 0;
    let revealNotified = false;

    const createTextParticles = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement("canvas");
      const off = offscreen.getContext("2d");
      if (!off) return;
      offscreen.width = Math.round(width);
      offscreen.height = Math.round(height);
      const maxTextWidth = width * 0.9;
      let fontSize = Math.min(104, Math.max(27, width * 0.082));
      off.font = `700 ${fontSize}px Geist, Arial, sans-serif`;
      const measured = off.measureText("MELVIN S MOSES").width;
      if (measured > maxTextWidth) {
        fontSize *= maxTextWidth / measured;
        off.font = `700 ${fontSize}px Geist, Arial, sans-serif`;
      }
      off.textAlign = "center";
      off.textBaseline = "middle";
      off.fillStyle = "#ffffff";
      off.fillText("MELVIN S MOSES", width / 2, height / 2);

      const pixels = off.getImageData(0, 0, offscreen.width, offscreen.height).data;
      particles.length = 0;
      const step = width < 520 ? 5 : 6;
      for (let y = 0; y < offscreen.height; y += step) {
        for (let x = 0; x < offscreen.width; x += step) {
          const alpha = pixels[(y * offscreen.width + x) * 4 + 3];
          if (alpha > 100 && Math.random() > 0.12) {
            const spread = Math.max(width, height) * 0.55;
            particles.push({
              x: x + (Math.random() - 0.5) * spread,
              y: y + (Math.random() - 0.5) * spread,
              targetX: x,
              targetY: y,
              size: Math.random() * 1.35 + 0.55,
              phase: Math.random() * Math.PI * 2,
              delay: Math.random() * 0.26,
              drift: Math.random() * 10 + 3,
            });
          }
        }
      }
    };

    const handlePointer = (event: PointerEvent) => {
      pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const clearPointer = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const resizeObserver = new ResizeObserver(createTextParticles);
    resizeObserver.observe(canvas);
    window.addEventListener("pointermove", handlePointer, { passive: true });
    window.addEventListener("pointerleave", clearPointer);
    createTextParticles();

    const draw = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const progress = reducedMotion ? 1 : Math.min(1, elapsed / duration);
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;
      context.clearRect(0, 0, width, height);

      for (const mote of ambient) {
        const driftTime = reducedMotion ? 0 : elapsed * mote.speed;
        const x = ((mote.x + Math.sin(driftTime + mote.phase) * 0.018 + 1) % 1) * width;
        const y = ((mote.y - driftTime * 0.4 + 1) % 1) * height;
        const twinkle = reducedMotion ? 0.2 : 0.12 + (Math.sin(elapsed * 0.001 + mote.phase) + 1) * 0.12;
        context.fillStyle = `rgba(117, 169, 158, ${twinkle})`;
        context.beginPath();
        context.arc(x, y, mote.size, 0, Math.PI * 2);
        context.fill();
      }

      for (const particle of particles) {
        const localProgress = Math.max(0, Math.min(1, (progress - particle.delay) / (1 - particle.delay)));
        const eased = 1 - Math.pow(1 - localProgress, 3);
        const floatAmount = reducedMotion ? 0 : 1 - eased;
        const x = particle.x + (particle.targetX - particle.x) * eased + Math.sin(elapsed * 0.0007 + particle.phase) * particle.drift * floatAmount + (reducedMotion ? 0 : pointer.x * (6 + particle.size * 3));
        const y = particle.y + (particle.targetY - particle.y) * eased + Math.cos(elapsed * 0.00065 + particle.phase) * particle.drift * floatAmount + (reducedMotion ? 0 : pointer.y * (5 + particle.size * 2));
        const twinkle = 0.55 + (Math.sin(elapsed * 0.002 + particle.phase) + 1) * 0.22;
        context.fillStyle = `rgba(242, 240, 232, ${twinkle})`;
        context.beginPath();
        context.arc(x, y, particle.size, 0, Math.PI * 2);
        context.fill();
      }

      if (!revealNotified && progress >= 1) {
        revealNotified = true;
        revealCallback.current();
      }
      frame = window.requestAnimationFrame(draw);
    };

    frame = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("pointerleave", clearPointer);
    };
  }, [duration]);

  return (
    <canvas
      ref={canvasRef}
      className="dust-name-canvas"
      role="img"
      aria-label="Dust particles slowly gather to reveal Melvin S Moses"
    />
  );
};

export default DustNameReveal;
