"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const frameRef = useRef<number>(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a, button, [role='button'], input, textarea, select, label")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    // Animation loop: ring follows mouse with lerp
    const animate = () => {
      const LERP = 0.1;
      ring.current.x += (mouse.current.x - ring.current.x) * LERP;
      ring.current.y += (mouse.current.y - ring.current.y) * LERP;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.current.x}px, ${mouse.current.y}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`;
      }

      frameRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(frameRef.current);
    };
  }, [isVisible]);

  return (
    <>
      {/* Inner dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "6px",
          height: "6px",
          background: "#c9a84c",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 99999,
          marginLeft: "-3px",
          marginTop: "-3px",
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.3s, width 0.2s, height 0.2s, background 0.2s",
          mixBlendMode: "difference",
        }}
      />

      {/* Outer ring */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: isHovering ? "48px" : "32px",
          height: isHovering ? "48px" : "32px",
          border: `1px solid ${isHovering ? "rgba(201,168,76,0.9)" : "rgba(201,168,76,0.5)"}`,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 99998,
          marginLeft: isHovering ? "-24px" : "-16px",
          marginTop: isHovering ? "-24px" : "-16px",
          opacity: isVisible ? 1 : 0,
          transition:
            "opacity 0.3s, width 0.25s cubic-bezier(0.25,0.46,0.45,0.94), height 0.25s cubic-bezier(0.25,0.46,0.45,0.94), border-color 0.25s, margin 0.25s cubic-bezier(0.25,0.46,0.45,0.94), background 0.25s",
          background: isHovering ? "rgba(201,168,76,0.08)" : "transparent",
        }}
      />
    </>
  );
}
