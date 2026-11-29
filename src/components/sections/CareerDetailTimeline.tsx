"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function CareerDetailTimeline({ children }: { children: ReactNode }) {
  const timelineRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const stages = Array.from(timeline.querySelectorAll<HTMLLIElement>(":scope > li"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let positions: number[] = [];
    let needsMeasurement = true;
    let active = false;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (document.hidden || reducedMotion.matches) return;

      const bounds = timeline.getBoundingClientRect();
      if (needsMeasurement) {
        positions = stages.map((stage) => stage.getBoundingClientRect().top - bounds.top + 9.5);
        needsMeasurement = false;
      }

      const cursor = window.innerHeight * 0.8 - bounds.top;
      stages.forEach((stage, index) => {
        const reached = String(cursor >= positions[index]);
        if (stage.dataset.reached !== reached) stage.dataset.reached = reached;
        if (index < stages.length - 1) {
          const progress = Math.max(0, Math.min(1,
            (cursor - positions[index]) / Math.max(1, positions[index + 1] - positions[index]),
          ));
          stage.style.setProperty("--timeline-progress", String(progress));
        }
      });
    };

    const schedule = () => {
      if (!frame && active && !document.hidden && !reducedMotion.matches) {
        frame = requestAnimationFrame(update);
      }
    };

    const resize = () => {
      needsMeasurement = true;
      schedule();
    };

    const configureMotion = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (reducedMotion.matches) {
        delete timeline.dataset.motion;
      } else {
        needsMeasurement = true;
        update();
        timeline.dataset.motion = "ready";
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) schedule();
      else if (!reducedMotion.matches && !document.hidden) update();
    }, { rootMargin: "15% 0px" });
    const resizeObserver = new ResizeObserver(resize);

    configureMotion();
    observer.observe(timeline);
    resizeObserver.observe(timeline);
    resizeObserver.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", schedule);
    reducedMotion.addEventListener("change", configureMotion);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", schedule);
      reducedMotion.removeEventListener("change", configureMotion);
      delete timeline.dataset.motion;
      stages.forEach((stage) => {
        delete stage.dataset.reached;
        stage.style.removeProperty("--timeline-progress");
      });
    };
  }, []);

  return <ol className="career-detail-timeline" ref={timelineRef}>{children}</ol>;
}
