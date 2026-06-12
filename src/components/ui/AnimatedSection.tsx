"use client";

import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedSectionProps {
  children: ReactNode;
  delay?: number;
  staggerChildren?: boolean;
  className?: string;
}

export default function AnimatedSection({
  children,
  delay = 0,
  staggerChildren = false,
  className = "",
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = staggerChildren ? Array.from(el.children) : el;

    gsap.fromTo(
      targets,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        delay,
        ease: "power2.out",
        stagger: staggerChildren ? 0.1 : 0,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === el) t.kill();
      });
    };
  }, [delay, staggerChildren]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ willChange: staggerChildren ? "auto" : "transform, opacity" }}
    >
      {children}
    </div>
  );
}
