import React, { useEffect, useRef } from "react";

const ParticlesBackground = () => {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles = [];
    const colors = [
      "rgba(255,255,255,0.9)",
      "rgba(255,255,255,0.6)",
      "rgba(255,255,255,0.3)",
    ];

    // set canvas size accounting for devicePixelRatio
    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      // CSS size (what layout uses)
      const cssWidth = window.innerWidth;
      const cssHeight = window.innerHeight;
      // actual pixel size
      canvas.width = Math.floor(cssWidth * dpr);
      canvas.height = Math.floor(cssHeight * dpr);
      // make canvas appear CSS sized
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;
      // scale drawing context so 1 unit = 1 CSS pixel
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.radius = Math.random() * 2 + 0.6;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.speedY = (Math.random() - 0.5) * 0.6;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.shadowBlur = Math.max(this.radius * 6, 8);
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce inside viewport
        if (this.x < -10) this.x = window.innerWidth + 10;
        if (this.x > window.innerWidth + 10) this.x = -10;
        if (this.y < -10) this.y = window.innerHeight + 10;
        if (this.y > window.innerHeight + 10) this.y = -10;

        this.draw();
      }
    }

    const createParticles = (count = 120) => {
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      // draw faint background composite if you want a glow effect (optional)
      // ctx.globalCompositeOperation = 'lighter';
      particles.forEach((p) => p.update());
      rafRef.current = requestAnimationFrame(animate);
    };

    // initialize
    setCanvasSize();
    createParticles(120);
    animate();

    // resize handler: recompute size and regenerate particles (so they fit)
    const onResize = () => {
      setCanvasSize();
      createParticles(Math.floor((window.innerWidth * window.innerHeight) / 10000)); // scale count to screen
    };
    window.addEventListener("resize", onResize);

    // cleanup on unmount
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Make sure canvas is on top of background but behind content.
  // Adjust classes to suit your layout — if it's invisible try removing -z-10
  return (
    <canvas
      ref={canvasRef}
      // inline styles ensure full-viewport coverage; change position to 'fixed' if you want it always visible
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: -1, // change or remove if hidden
      }}
    />
  );
};

export default ParticlesBackground;


