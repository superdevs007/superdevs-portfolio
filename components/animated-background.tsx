"use client";

import { useEffect, useRef } from "react";

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let nodes: Node[] = [];
    let codeLines: CodeLine[] = [];
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    // Neural network nodes representing AI
    class Node {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      size: number;
      pulsePhase: number;
      pulseSpeed: number;
      connections: number[];
      layer: number;

      constructor(x: number, y: number, layer: number) {
        this.baseX = x;
        this.baseY = y;
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 2;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
        this.connections = [];
        this.layer = layer;
      }

      update(time: number, mouseX: number, mouseY: number) {
        // Subtle floating motion
        this.x = this.baseX + Math.sin(time * 0.001 + this.pulsePhase) * 5;
        this.y = this.baseY + Math.cos(time * 0.0015 + this.pulsePhase) * 5;

        // React to mouse
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          this.x -= dx * force * 0.02;
          this.y -= dy * force * 0.02;
        }
      }

      draw(ctx: CanvasRenderingContext2D, time: number) {
        const pulse = Math.sin(time * this.pulseSpeed + this.pulsePhase) * 0.5 + 0.5;
        const glowSize = this.size + pulse * 8;

        // Outer glow
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, glowSize * 3
        );
        gradient.addColorStop(0, `rgba(59, 130, 246, ${0.3 * pulse})`);
        gradient.addColorStop(0.5, `rgba(139, 92, 246, ${0.1 * pulse})`);
        gradient.addColorStop(1, "rgba(59, 130, 246, 0)");

        ctx.beginPath();
        ctx.arc(this.x, this.y, glowSize * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${0.6 + pulse * 0.4})`;
        ctx.fill();
      }
    }

    // Floating code snippets representing Web Development
    class CodeLine {
      x: number;
      y: number;
      text: string;
      speed: number;
      opacity: number;
      fadeDirection: number;
      fontSize: number;

      constructor(canvasWidth: number, canvasHeight: number) {
        const codeSnippets = [
          "<div className=\"flex\">",
          "const app = () => {",
          "export default Page",
          "npm run build",
          "git push origin",
          "async function()",
          "return <Component />",
          "useState(null)",
          "useEffect(() => {})",
          "fetch('/api/data')",
          "model.predict(x)",
          "neural.forward()",
          "torch.tensor()",
          "AI.generate()",
          "transform(data)",
          "deploy --prod",
          "interface Props {}",
          "type User = {",
          "await response",
          "router.push('/')",
        ];

        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.text = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
        this.speed = Math.random() * 0.3 + 0.1;
        this.opacity = Math.random() * 0.15 + 0.05;
        this.fadeDirection = Math.random() > 0.5 ? 1 : -1;
        this.fontSize = Math.random() * 4 + 10;
      }

      update(canvasHeight: number) {
        this.y -= this.speed;
        this.opacity += this.fadeDirection * 0.001;

        if (this.opacity > 0.2) this.fadeDirection = -1;
        if (this.opacity < 0.03) this.fadeDirection = 1;

        if (this.y < -20) {
          this.y = canvasHeight + 20;
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.font = `${this.fontSize}px "SF Mono", "Fira Code", monospace`;
        ctx.fillStyle = `rgba(100, 116, 139, ${this.opacity})`;
        ctx.fillText(this.text, this.x, this.y);
      }
    }

    const initElements = () => {
      nodes = [];
      codeLines = [];

      // Create neural network grid pattern
      const cols = Math.ceil(canvas.width / 120);
      const rows = Math.ceil(canvas.height / 120);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          if (Math.random() > 0.4) {
            const x = i * 120 + Math.random() * 60 + 30;
            const y = j * 120 + Math.random() * 60 + 30;
            const node = new Node(x, y, i);
            nodes.push(node);
          }
        }
      }

      // Create connections between nearby nodes
      nodes.forEach((node, index) => {
        nodes.forEach((other, otherIndex) => {
          if (index !== otherIndex) {
            const dx = node.x - other.x;
            const dy = node.y - other.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 180 && node.connections.length < 3) {
              node.connections.push(otherIndex);
            }
          }
        });
      });

      // Create floating code lines
      const lineCount = Math.floor((canvas.width * canvas.height) / 50000);
      for (let i = 0; i < lineCount; i++) {
        codeLines.push(new CodeLine(canvas.width, canvas.height));
      }
    };

    const drawConnections = (ctx: CanvasRenderingContext2D, time: number) => {
      nodes.forEach((node) => {
        node.connections.forEach((connectionIndex) => {
          const other = nodes[connectionIndex];
          if (!other) return;

          const dx = other.x - node.x;
          const dy = other.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Data pulse traveling along connection
          const pulsePos = ((time * 0.002 + node.pulsePhase) % 1);
          const pulseX = node.x + dx * pulsePos;
          const pulseY = node.y + dy * pulsePos;

          // Connection line
          const gradient = ctx.createLinearGradient(node.x, node.y, other.x, other.y);
          gradient.addColorStop(0, "rgba(59, 130, 246, 0.1)");
          gradient.addColorStop(0.5, "rgba(139, 92, 246, 0.15)");
          gradient.addColorStop(1, "rgba(16, 185, 129, 0.1)");

          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1;
          ctx.stroke();

          // Data pulse dot
          ctx.beginPath();
          ctx.arc(pulseX, pulseY, 2, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(16, 185, 129, 0.6)";
          ctx.fill();
        });
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time++;

      // Draw code lines in background
      codeLines.forEach((line) => {
        line.update(canvas.height);
        line.draw(ctx);
      });

      // Draw connections
      drawConnections(ctx, time);

      // Draw and update nodes
      nodes.forEach((node) => {
        node.update(time, mouseRef.current.x, mouseRef.current.y);
        node.draw(ctx, time);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    resizeCanvas();
    initElements();
    animate();

    window.addEventListener("resize", () => {
      resizeCanvas();
      initElements();
    });
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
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
