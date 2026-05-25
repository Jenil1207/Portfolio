import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

// Lightweight animated canvas — replaces heavy Spline 3D scene
function AnimatedCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let width, height;

    const PARTICLE_COUNT = 80;
    const particles = [];

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const randBetween = (a, b) => a + Math.random() * (b - a);

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: randBetween(0, width),
          y: randBetween(0, height),
          r: randBetween(1, 2.5),
          vx: randBetween(-0.15, 0.15),
          vy: randBetween(-0.15, 0.15),
          alpha: randBetween(0.3, 0.9),
        });
      }
    };

    resize();
    initParticles();
    window.addEventListener('resize', () => { resize(); initParticles(); });

    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      t += 0.004;

      // --- Aurora gradient background blobs ---
      const drawBlob = (cx, cy, r1, r2, color) => {
        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, r1);
        grd.addColorStop(0, color);
        grd.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.ellipse(cx, cy, r1, r2, 0, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
      };

      // Slowly drifting aurora blobs
      drawBlob(
        width * 0.25 + Math.sin(t * 0.7) * 80,
        height * 0.4 + Math.cos(t * 0.5) * 60,
        340, 200,
        'rgba(99,102,241,0.18)'
      );
      drawBlob(
        width * 0.75 + Math.cos(t * 0.6) * 100,
        height * 0.35 + Math.sin(t * 0.8) * 50,
        280, 180,
        'rgba(217,70,239,0.14)'
      );
      drawBlob(
        width * 0.5 + Math.sin(t * 0.4) * 60,
        height * 0.7 + Math.cos(t * 0.6) * 40,
        260, 160,
        'rgba(20,184,166,0.13)'
      );

      // --- Floating particles ---
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.alpha * 0.6})`;
        ctx.fill();

        // Draw connecting lines between nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255,255,255,${(1 - dist / 120) * 0.07})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: 'block' }}
    />
  );
}

export default function EnhancedHero() {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const offsetX = (e.clientX - cx) / rect.width;
    const offsetY = (e.clientY - cy) / rect.height;
    const title = ref.current.querySelector('[data-hero-title]');
    if (title) {
      title.style.transform = `translate3d(${offsetX * 16}px, ${offsetY * 12}px, 0)`;
      title.style.transition = 'transform 0.1s ease-out';
    }
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    const title = ref.current.querySelector('[data-hero-title]');
    if (title) {
      title.style.transform = 'translate3d(0,0,0)';
      title.style.transition = 'transform 0.6s ease-out';
    }
  };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[90vh] min-h-[640px] w-full overflow-hidden bg-[#0b0d10]"
    >
      {/* Lightweight canvas replaces Spline */}
      <AnimatedCanvas />

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0b0d10]" />

      {/* Hero content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium bg-white/10 text-white/80 ring-1 ring-white/20 mb-5"
            >
              Engineering Student · KJSCE 28
            </motion.p>

            <motion.h1
              data-hero-title
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_24px_rgba(14,165,233,0.2)]"
              style={{ willChange: 'transform' }}
            >
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                Jenil Bhanushali
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-4 text-lg text-white/75 max-w-xl"
            >
              Engineering student at KJ Somaiya, turning curiosity into code — one project at a time. Passionate about building things that are useful, beautiful, and a little bit fun.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center rounded-md bg-teal-500/90 hover:bg-teal-400 text-black font-semibold px-5 py-2.5 shadow-lg shadow-teal-500/20 transition"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-md bg-white/10 hover:bg-white/20 text-white font-medium px-5 py-2.5 border border-white/10 transition"
              >
                Contact Me
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
