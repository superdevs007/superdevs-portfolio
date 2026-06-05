"use client";

import { useEffect, useRef } from "react";

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let orbs: Orb[] = [];
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const colors = [
      { r: 59, g: 130, b: 246 },   // Blue
      { r: 16, g: 185, b: 129 },   // Emerald
      { r: 139, g: 92, b: 246 },   // Violet
      { r: 236, g: 72, b: 153 },   // Pink
      { r: 245, g: 158, b: 11 },   // Amber
    ];

    class Orb {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      size: number;
      color: { r: number; g: number; b: number };
      angle: number;
      speed: number;
      range: number;
      canvasWidth: number;
      canvasHeight: number;

      constructor(canvasWidth: number, canvasHeight: number) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.baseX = Math.random() * canvasWidth;
        this.baseY = Math.random() * canvasHeight;
        this.x = this.baseX;
        this.y = this.baseY;
        this.size = Math.random() * 300 + 200;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 0.002 + 0.001;
        this.range = Math.random() * 100 + 50;
      }

      update(time: number) {
        this.x = this.baseX + Math.sin(this.angle + time * this.speed) * this.range;
        this.y = this.baseY + Math.cos(this.angle + time * this.speed * 0.8) * this.range;
      }

      draw(ctx: CanvasRenderingContext2D) {
        const gradient = ctx.createRadialGradient(
          this.x,
          this.y,
          0,
          this.x,
          this.y,
          this.size
        );
        gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0.15)`);
        gradient.addColorStop(0.5, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0.05)`);
        gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`);

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }
    }

    const initOrbs = () => {
      orbs = [];
      const orbCount = Math.max(5, Math.floor((canvas.width * canvas.height) / 200000));
      for (let i = 0; i < orbCount; i++) {
        orbs.push(new Orb(canvas.width, canvas.height));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time++;

      orbs.forEach((orb) => {
        orb.update(time);
        orb.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initOrbs();
    animate();

    const handleResize = () => {
      resizeCanvas();
      initOrbs();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
}
