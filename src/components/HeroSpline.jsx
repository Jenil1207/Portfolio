import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Spline from '@splinetool/react-spline';

// Legacy hero using Spline 3D — heavy on CPU/RAM
export default function HeroSpline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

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
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Spline
          scene="https://prod.spline.design/qQUip0dJPqrrPryE/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0b0d10]" />

      <div className="relative z-10 h-full flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium bg-white/10 text-white/80 ring-1 ring-white/20 mb-5"
            >
              Engineering Student · KJ Somaiya · Builder
            </motion.p>

            <motion.h1
              data-hero-title
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_24px_rgba(14,165,233,0.25)]"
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
