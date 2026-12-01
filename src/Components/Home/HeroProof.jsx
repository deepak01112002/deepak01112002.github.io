import React, { useEffect, useRef, useState } from "react";

const stats = [
  { value: 300, suffix: "+", label: "REST APIs built" },
  { value: 10, suffix: "K+", label: "platform users" },
  { value: 15, suffix: "+", label: "client projects delivered" },
];

export default function HeroProof() {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion && reducedMotion.matches) return;

    let frame;
    let observer;
    let started = false;
    const animate = () => {
      if (started) return;
      started = true;
      let start;
      const tick = time => {
        if (start === undefined) start = time;
        const fraction = Math.min((time - start) / 1200, 1);
        setProgress(1 - Math.pow(1 - fraction, 3));
        if (fraction < 1) frame = window.requestAnimationFrame(tick);
      };
      setProgress(0);
      frame = window.requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          animate();
          observer.disconnect();
        }
      }, { threshold: 0.25 });
      observer.observe(containerRef.current);
    } else {
      animate();
    }

    return () => {
      if (observer) observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hero-proof" ref={containerRef}>
      {stats.map(stat => (
        <div key={stat.label} role="group" aria-label={`${stat.value}${stat.suffix} ${stat.label}`}>
          <strong aria-hidden="true">{Math.round(stat.value * progress)}{stat.suffix}</strong>
          <span aria-hidden="true">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
