"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

type Ripple = {
  x: number;
  y: number;
  radius: number;
  alpha: number;
};

export default function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let particles: Particle[] = [];
    let ripples: Ripple[] = [];

    const pointer = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = window.matchMedia("(max-width: 820px)").matches;

      const count = isMobile
        ? Math.min(Math.max(Math.floor((width * height) / 18000), 14), 34)
        : Math.min(
            Math.max(Math.floor((width * height) / 11500), 28),
            105
          );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.7 + 0.8,
      }));
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleClick = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();

      ripples.push({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        radius: 3,
        alpha: 0.8,
      });

      if (ripples.length > 5) ripples.shift();
    };

    const draw = () => {
      // MOBILE_NETWORK_REFINEMENT_V1
      const isMobile = window.matchMedia("(max-width: 820px)").matches;

      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;

          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        }

        if (pointer.active && !reducedMotion) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 115 && distance > 0) {
            const force = (115 - distance) / 115;
            particle.x += (dx / distance) * force * 0.65;
            particle.y += (dy / distance) * force * 0.65;
          }
        }

        const glowRadius = isMobile ? 8 : 13;

        const glow = context.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          glowRadius
        );

        glow.addColorStop(
          0,
          isMobile
            ? "rgba(52, 220, 199, 0.24)"
            : "rgba(52, 220, 199, 0.65)"
        );
        glow.addColorStop(1, "rgba(52, 220, 199, 0)");

        context.fillStyle = glow;
        context.beginPath();
        context.arc(particle.x, particle.y, glowRadius, 0, Math.PI * 2);
        context.fill();

        context.fillStyle = isMobile
          ? "rgba(90, 244, 225, 0.48)"
          : "rgba(90, 244, 225, 0.85)";
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          const connectionDistance = isMobile ? 105 : 145;

          if (distance < connectionDistance) {
            const opacity =
              (1 - distance / connectionDistance) *
              (isMobile ? 0.13 : 0.35);

            context.strokeStyle = `rgba(31, 190, 176, ${opacity})`;
            context.lineWidth = 0.7;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
      }

      if (pointer.active && !isMobile) {
        for (const particle of particles) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 170) {
            context.strokeStyle = `rgba(52, 220, 199, ${
              (1 - distance / 170) * 0.65
            })`;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(pointer.x, pointer.y);
            context.lineTo(particle.x, particle.y);
            context.stroke();
          }
        }
      }

      ripples = ripples.filter((ripple) => ripple.alpha > 0.015);

      for (const ripple of ripples) {
        context.beginPath();
        context.arc(
          ripple.x,
          ripple.y,
          ripple.radius,
          0,
          Math.PI * 2
        );
        context.strokeStyle = `rgba(52, 220, 199, ${ripple.alpha})`;
        context.lineWidth = 1.5;
        context.stroke();

        if (!reducedMotion) {
          ripple.radius += 2.1;
          ripple.alpha *= 0.965;
        }
      }

      if (!reducedMotion) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();

    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    canvas.addEventListener("click", handleClick);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      aria-hidden="true"
    />
  );
}
