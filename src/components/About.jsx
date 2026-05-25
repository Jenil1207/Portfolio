import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// ─── Android Robot SVG Avatar (mouse-tracking) ────────────────────────────────
function AndroidBot() {
  const botRef = useRef(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [headTilt, setHeadTilt] = useState(0);
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!botRef.current) return;
      const rect = botRef.current.getBoundingClientRect();
      const botCX = rect.left + rect.width / 2;
      const botCY = rect.top + rect.height * 0.30; // approx eye level

      const dx = e.clientX - botCX;
      const dy = e.clientY - botCY;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const maxPupil = 14;
      const angle = Math.atan2(dy, dx);
      const travel = Math.min(maxPupil, dist * 0.15);

      setPupil({
        x: Math.cos(angle) * travel,
        y: Math.sin(angle) * travel,
      });

      // Subtle head tilt toward mouse
      setHeadTilt(Math.max(-14, Math.min(14, (dx / (rect.width || 1)) * 20)));
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  // Auto-blink
  useEffect(() => {
    let timeout;
    const scheduleBlink = () => {
      timeout = setTimeout(() => {
        setBlink(true);
        setTimeout(() => {
          setBlink(false);
          scheduleBlink();
        }, 160);
      }, 2800 + Math.random() * 2200);
    };
    scheduleBlink();
    return () => clearTimeout(timeout);
  }, []);

  const eyeScaleY = blink ? 0.07 : 1;

  return (
    <div ref={botRef} className="relative flex flex-col items-center select-none w-full h-full">
      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: '90%',
          height: '90%',
          top: '5%',
          left: '5%',
          background:
            'radial-gradient(circle at 50% 40%, rgba(61,220,132,0.18) 0%, rgba(99,102,241,0.12) 50%, transparent 75%)',
          filter: 'blur(20px)',
        }}
      />

      <motion.svg
        viewBox="0 0 200 290"
        width="100%"
        height="100%"
        style={{
          filter: 'drop-shadow(0 8px 32px rgba(61,220,132,0.30))',
          transform: `rotate(${headTilt * 0.25}deg)`,
          transition: 'transform 0.15s ease-out',
        }}
        xmlns="http://www.w3.org/2000/svg"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <defs>
          <linearGradient id="ab-bodyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3DDC84" />
            <stop offset="100%" stopColor="#1a7a45" />
          </linearGradient>
          <linearGradient id="ab-headGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4DF09A" />
            <stop offset="100%" stopColor="#2EB870" />
          </linearGradient>
          <linearGradient id="ab-screenGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b1a2e" />
            <stop offset="100%" stopColor="#0f2744" />
          </linearGradient>
          <linearGradient id="ab-shine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="ab-armGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2EB870" />
            <stop offset="100%" stopColor="#1a5c38" />
          </linearGradient>
          <linearGradient id="ab-legGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2EB870" />
            <stop offset="100%" stopColor="#174f30" />
          </linearGradient>
          <radialGradient id="ab-eyeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00ffcc" stopOpacity="0.5" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <filter id="ab-glow">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Clip pupils inside eye whites */}
          <clipPath id="ab-clipL">
            <circle cx="74" cy="74" r="14" />
          </clipPath>
          <clipPath id="ab-clipR">
            <circle cx="126" cy="74" r="14" />
          </clipPath>
        </defs>

        {/* ── Antenna ── */}
        <line x1="100" y1="20" x2="100" y2="42" stroke="#3DDC84" strokeWidth="3" strokeLinecap="round" />
        <circle cx="100" cy="14" r="7" fill="#3DDC84" filter="url(#ab-glow)">
          <animate attributeName="opacity" values="1;0.25;1" dur="2s" repeatCount="indefinite" />
          <animate attributeName="r" values="7;9;7" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* ── Head ── */}
        <rect
          x="54" y="42" width="92" height="72"
          rx="22" ry="22"
          fill="url(#ab-headGrad)"
          style={{
            transform: `rotate(${headTilt * 0.45}deg)`,
            transformOrigin: '100px 78px',
            transition: 'transform 0.12s ease-out',
          }}
        />
        <rect x="62" y="46" width="76" height="30" rx="14" fill="url(#ab-shine)" opacity="0.75" />

        {/* ── Left Eye ── */}
        <g>
          <circle cx="74" cy="74" r="15"
            fill="white"
            style={{ filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.3))' }}
          />
          <circle cx="74" cy="74" r="15" fill="url(#ab-eyeGlow)" opacity="0.3" />
          <g clipPath="url(#ab-clipL)">
            <circle cx={74 + pupil.x} cy={74 + pupil.y} r="8" fill="#00bfff" filter="url(#ab-glow)" />
            <circle cx={74 + pupil.x} cy={74 + pupil.y} r={4 * eyeScaleY} fill="#0a0a0a" />
            <circle cx={71 + pupil.x} cy={71 + pupil.y} r="1.5" fill="white" opacity="0.85" />
          </g>
        </g>

        {/* ── Right Eye ── */}
        <g>
          <circle cx="126" cy="74" r="15"
            fill="white"
            style={{ filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.3))' }}
          />
          <circle cx="126" cy="74" r="15" fill="url(#ab-eyeGlow)" opacity="0.3" />
          <g clipPath="url(#ab-clipR)">
            <circle cx={126 + pupil.x} cy={74 + pupil.y} r="8" fill="#00bfff" filter="url(#ab-glow)" />
            <circle cx={126 + pupil.x} cy={74 + pupil.y} r={4 * eyeScaleY} fill="#0a0a0a" />
            <circle cx={123 + pupil.x} cy={71 + pupil.y} r="1.5" fill="white" opacity="0.85" />
          </g>
        </g>

        {/* Mouth */}
        <path d="M 83 98 Q 100 108 117 98" stroke="#1a5c38" strokeWidth="2.8" fill="none" strokeLinecap="round" />

        {/* Side bolts */}
        <circle cx="53" cy="78" r="5.5" fill="#2EB870" stroke="#1a5c38" strokeWidth="1.2" />
        <circle cx="147" cy="78" r="5.5" fill="#2EB870" stroke="#1a5c38" strokeWidth="1.2" />

        {/* ── Body ── */}
        <rect x="50" y="118" width="100" height="92" rx="15" fill="url(#ab-bodyGrad)" />
        <rect x="58" y="123" width="84" height="30" rx="9" fill="url(#ab-shine)" opacity="0.5" />

        {/* Chest screen */}
        <rect x="66" y="136" width="68" height="56" rx="9" fill="url(#ab-screenGrad)" opacity="0.88" />
        <rect x="73" y="144" width="38" height="3.5" rx="1.5" fill="#00e5ff" opacity="0.75" />
        <rect x="73" y="152" width="28" height="3.5" rx="1.5" fill="#3DDC84" opacity="0.65" />
        <rect x="73" y="160" width="46" height="3.5" rx="1.5" fill="#a78bfa" opacity="0.65" />
        <rect x="73" y="168" width="22" height="3.5" rx="1.5" fill="#00e5ff" opacity="0.5" />
        <rect x="97" y="168" width="7" height="3.5" rx="1.2" fill="#00e5ff">
          <animate attributeName="opacity" values="1;0;1" dur="0.95s" repeatCount="indefinite" />
        </rect>

        {/* ── Left Arm ── */}
        <rect x="16" y="121" width="30" height="74" rx="13" fill="url(#ab-armGrad)">
          <animateTransform attributeName="transform" type="rotate"
            values="-10,31,158;10,31,158;-10,31,158" dur="3.5s" repeatCount="indefinite"
            calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" />
        </rect>
        <circle cx="31" cy="200" r="11" fill="#2EB870">
          <animateTransform attributeName="transform" type="rotate"
            values="-10,31,158;10,31,158;-10,31,158" dur="3.5s" repeatCount="indefinite"
            calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" />
        </circle>

        {/* ── Right Arm ── */}
        <rect x="154" y="121" width="30" height="74" rx="13" fill="url(#ab-armGrad)">
          <animateTransform attributeName="transform" type="rotate"
            values="10,169,158;-10,169,158;10,169,158" dur="3.5s" repeatCount="indefinite"
            calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" />
        </rect>
        <circle cx="169" cy="200" r="11" fill="#2EB870">
          <animateTransform attributeName="transform" type="rotate"
            values="10,169,158;-10,169,158;10,169,158" dur="3.5s" repeatCount="indefinite"
            calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" />
        </circle>

        {/* ── Left Leg ── */}
        <rect x="63" y="212" width="30" height="62" rx="11" fill="url(#ab-legGrad)" />
        <ellipse cx="78" cy="275" rx="17" ry="7.5" fill="#1a5c38" />

        {/* ── Right Leg ── */}
        <rect x="107" y="212" width="30" height="62" rx="11" fill="url(#ab-legGrad)" />
        <ellipse cx="122" cy="275" rx="17" ry="7.5" fill="#1a5c38" />
      </motion.svg>

      {/* Name badge */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mt-3 text-xs font-semibold tracking-[0.2em] uppercase text-teal-400/70"
      >
      </motion.span>
    </div>
  );
}

// ─── About Section ─────────────────────────────────────────────────────────────
export default function About() {
  const skills = [
    { label: 'FireBase OAuth and SDK', color: 'bg-indigo-400' },
    { label: 'SQL & MongoDB', color: 'bg-fuchsia-400' },
    { label: 'React, Node.js, Express.js', color: 'bg-cyan-400' },
    { label: 'API & Realtime UX', color: 'bg-emerald-400' },
  ];

  return (
    <section id="about" className="relative py-24">
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-10 items-center">

          {/* ── Robot Avatar (replaces photo) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 flex items-center justify-center"
          >
            {/* Gradient border frame */}
            <div className="relative w-full max-w-[260px] aspect-square rounded-2xl p-[2px]"
              style={{ background: 'linear-gradient(135deg, #6366f1, #d946ef, #22d3ee)' }}
            >
              <div className="w-full h-full rounded-2xl bg-[#0f1117] flex items-center justify-center overflow-hidden">
                <AndroidBot />
              </div>
            </div>
          </motion.div>

          {/* ── Bio & Skills ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-3"
          >
            <h2 className="text-3xl font-bold text-white">About Me</h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              I'm <span className="text-white font-medium">Jenil Bhanushali</span>, an engineering
              student at <span className="text-teal-300 font-medium">KJ Somaiya School of Engineering</span>.
              I'm passionate about coding and love experimenting with new technologies. Whether it's building a
              web app from scratch, solving algorithmic puzzles, or exploring how creative interfaces work,
              I'm always enthusiastic to learn and build. I believe the best way to grow is to keep
              shipping things, even if they're imperfect at first.
            </p>

            <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm text-white/80">
              {skills.map((skill) => (
                <li key={skill.label} className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${skill.color}`} />
                  {skill.label}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
