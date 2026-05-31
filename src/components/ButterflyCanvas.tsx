"use client";

import { useEffect, useRef } from "react";

interface Butterfly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  wingAngle: number;
  wingSpeed: number;
  size: number;
  opacity: number;
  color: string;
  angle: number; // direction of travel
  wobble: number;
  wobbleSpeed: number;
  trail: { x: number; y: number; opacity: number }[];
}

const COLORS = [
  "rgba(200, 168, 76,",   // gold
  "rgba(224, 192, 106,",  // light gold
  "rgba(180, 140, 50,",   // dark gold
  "rgba(240, 210, 130,",  // pale gold
];

function createButterfly(width: number, height: number): Butterfly {
  const angle = Math.random() * Math.PI * 2;
  const speed = 0.4 + Math.random() * 0.5;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    wingAngle: Math.random() * Math.PI,
    wingSpeed: 0.06 + Math.random() * 0.06,
    size: 8 + Math.random() * 14,
    opacity: 0.15 + Math.random() * 0.5,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    angle,
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.01 + Math.random() * 0.02,
    trail: [],
  };
}

function drawButterfly(
  ctx: CanvasRenderingContext2D,
  b: Butterfly
) {
  const { x, y, wingAngle, size, opacity, color, angle } = b;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle + Math.PI / 2);

  // Wing flap: scale Y of wings based on sine of wingAngle
  const flapY = Math.abs(Math.sin(wingAngle));

  // Draw trail
  b.trail.forEach((t) => {
    ctx.save();
    ctx.globalAlpha = t.opacity * opacity * 0.3;
    ctx.fillStyle = `${color} 1)`;
    ctx.beginPath();
    ctx.arc(t.x - x, t.y - y, size * 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Left wing (upper)
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = `${color} ${opacity})`;

  // Upper left wing
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(
    -size * 1.4, -size * flapY * 1.2,
    -size * 1.8, -size * flapY * 0.4,
    -size * 0.2, size * 0.5
  );
  ctx.closePath();
  ctx.fill();

  // Upper right wing
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(
    size * 1.4, -size * flapY * 1.2,
    size * 1.8, -size * flapY * 0.4,
    size * 0.2, size * 0.5
  );
  ctx.closePath();
  ctx.fill();

  // Lower left wing (smaller)
  ctx.globalAlpha = opacity * 0.75;
  ctx.fillStyle = `${color} ${opacity * 0.75})`;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.3);
  ctx.bezierCurveTo(
    -size * 0.9, -size * flapY * 0.5,
    -size * 1.1, size * flapY * 0.5,
    -size * 0.1, size * 1.1
  );
  ctx.closePath();
  ctx.fill();

  // Lower right wing (smaller)
  ctx.beginPath();
  ctx.moveTo(0, size * 0.3);
  ctx.bezierCurveTo(
    size * 0.9, -size * flapY * 0.5,
    size * 1.1, size * flapY * 0.5,
    size * 0.1, size * 1.1
  );
  ctx.closePath();
  ctx.fill();

  // Body
  ctx.globalAlpha = opacity;
  ctx.fillStyle = `rgba(240, 200, 100, ${opacity})`;
  ctx.beginPath();
  ctx.ellipse(0, size * 0.4, size * 0.08, size * 0.7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Antennae
  ctx.globalAlpha = opacity * 0.6;
  ctx.strokeStyle = `${color} ${opacity * 0.6})`;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.1);
  ctx.quadraticCurveTo(-size * 0.5, -size * 0.9, -size * 0.7, -size * 1.1);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.1);
  ctx.quadraticCurveTo(size * 0.5, -size * 0.9, size * 0.7, -size * 1.1);
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}

export default function ButterflyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;
    canvas.width = width;
    canvas.height = height;

    const COUNT = 12;
    const butterflies: Butterfly[] = Array.from({ length: COUNT }, () =>
      createButterfly(width, height)
    );

    const handleResize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", handleResize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      butterflies.forEach((b) => {
        // Add to trail
        b.trail.push({ x: b.x, y: b.y, opacity: 0.6 });
        if (b.trail.length > 8) b.trail.shift();
        b.trail.forEach((t) => (t.opacity *= 0.88));

        // Flap wings
        b.wingAngle += b.wingSpeed;

        // Wobble direction slightly
        b.wobble += b.wobbleSpeed;
        b.angle += Math.sin(b.wobble) * 0.015;
        b.vx = Math.cos(b.angle) * (0.4 + Math.abs(Math.sin(b.wobble)) * 0.3);
        b.vy = Math.sin(b.angle) * (0.4 + Math.abs(Math.sin(b.wobble)) * 0.3);

        b.x += b.vx;
        b.y += b.vy;

        // Wrap around edges
        if (b.x < -50) b.x = width + 50;
        if (b.x > width + 50) b.x = -50;
        if (b.y < -50) b.y = height + 50;
        if (b.y > height + 50) b.y = -50;

        drawButterfly(ctx, b);
      });

      frameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
