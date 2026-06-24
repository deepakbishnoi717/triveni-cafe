import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  fadeSpeed: number;
  maxOpacity: number;
}

export default function DustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const maxParticles = 60;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    resizeCanvas();

    // ResizeObserver to adapt smoothly to dynamic layouts
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const createParticle = (initYAtBottom = false): Particle => {
      const radius = Math.random() * 1.5 + 0.5;
      const x = Math.random() * canvas.width;
      // Start some at the bottom if recycling, otherwise spread initially
      const y = initYAtBottom ? canvas.height + 10 : Math.random() * canvas.height;
      const speedY = -(Math.random() * 0.4 + 0.1); // Drifting upwards
      const speedX = (Math.random() * 0.3 - 0.15); // Slight drift side to side
      const maxOpacity = Math.random() * 0.4 + 0.15;
      
      return {
        x,
        y,
        radius,
        speedY,
        speedX,
        opacity: Math.random() * maxOpacity,
        fadeSpeed: 0.002 + Math.random() * 0.005,
        maxOpacity,
      };
    };

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(false));
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(201, 146, 42, 0.35)"; // Gold color

      particles.forEach((p, idx) => {
        // Move particle
        p.y += p.speedY;
        p.x += p.speedX;

        // Breathe/twinkle opacity
        p.opacity += p.fadeSpeed;
        if (p.opacity > p.maxOpacity || p.opacity < 0.02) {
          p.fadeSpeed = -p.fadeSpeed;
        }

        // Draw
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 146, 42, ${Math.max(0, p.opacity)})`;
        ctx.shadowColor = "rgba(201, 146, 42, 0.4)";
        ctx.shadowBlur = p.radius * 3;
        ctx.fill();

        // Recycle if goes off-screen
        if (p.y < -10 || p.x < -10 || p.x > canvas.width + 10) {
          particles[idx] = createParticle(true);
        }
      });

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="dust-particle-canvas"
      className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-70"
    />
  );
}
