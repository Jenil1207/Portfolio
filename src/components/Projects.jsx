import { motion } from 'framer-motion';
import { BarChart2, Flag, Terminal, Bot, Briefcase, Brain, ExternalLink } from 'lucide-react';

const items = [
  {
    title: 'GMM',
    desc: 'A Discord bot with 500+ active users simulating real-time cricket matches with rating-based outcomes. Generated dynamic match visuals using Canvas and Sharp; designed player progression systems and admin commands.',
    icon: Bot,
    link: 'https://github.com/Jenil-Bhanushali',
    tags: ['Node.js', 'Discord.js', 'MongoDB', 'Canvas', 'Sharp', 'Python'],
  },
  {
    title: 'Formula Manager',
    desc: 'A full-stack F1 hub featuring live driver standings, race schedules, team insights, countdown timers, and a real-time fantasy league with dynamic scoring and live leaderboard updates. Integrated external APIs and 3D animations.',
    icon: Flag,
    link: 'https://formula-won.netlify.app/',
    tags: ['HTML', 'CSS', 'Python', 'FastAPI', 'Firebase', 'SQL'],
  },
  {
    title: 'DevArena',
    desc: 'A full-stack competitive coding platform combining AI-powered learning, gamified progression, and real-time collaboration. Features Google OAuth, protected routes, user progression tracking, and an AI Code Explainer powered by the Gemini API.',
    icon: Terminal,
    link: 'https://github.com/Jenil-Bhanushali',
    tags: ['React 19', 'Vite', 'Zustand', 'Tailwind', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'OpenAI API'],
    wip: true,
  },
  {
    title: 'VyaaparSync',
    desc: 'A full-stack SaaS platform for business operations, bill management, GST reporting, and accounting tailored for Indian businesses. Features OCR-based data extraction, role-based authentication, and a business insights dashboard.',
    icon: Briefcase,
    link: 'https://github.com/Jenil-Bhanushali',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'OCR', 'Electron'],
    wip: true,
  },
  {
    title: 'LifeSync',
    desc: 'Aggregates tasks from Google Classroom and Gmail into a unified dashboard with AI-powered prioritization. Features Google authentication via Firebase, task sync via Classroom API, and AI-based email task extraction using Gemini AI.',
    icon: Brain,
    link: 'https://github.com/Jenil-Bhanushali',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Google APIs', 'Gemini AI'],
    wip: true,
  },
  {
    title: 'FinSync',
    desc: 'A personal finance tracker that goes beyond budgeting — assess loan risk & eligibility, visualize spending with interactive charts, and get daily, weekly & monthly recaps. Supports categorized income/expense logging and PDF export.',
    icon: BarChart2,
    link: 'https://finsyncapp.netlify.app/',
    tags: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="absolute inset-0 -z-0 pointer-events-none bg-[radial-gradient(50%_50%_at_50%_10%,rgba(99,102,241,0.25)_0%,transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Selected Work</h2>
          <p className="mt-3 text-white/70">A few things I've built — from Discord bots and finance tools to AI-powered platforms.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none bg-gradient-to-tr from-indigo-500/10 via-fuchsia-500/10 to-cyan-400/10" />
              <div className="flex items-start justify-between">
                <div className="p-2 rounded-lg bg-white/10 border border-white/20 text-white">
                  <item.icon size={18} />
                </div>
                <div className="flex items-center gap-2">
                  {item.wip && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/20 font-medium">
                      WIP
                    </span>
                  )}
                  <span className="text-xs text-white/60">0{i + 1}</span>
                  <ExternalLink size={13} className="text-white/30 group-hover:text-white/70 transition" />
                </div>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{item.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <span key={t} className="text-[11px] px-2 py-1 rounded-full bg-white/10 text-white/80 border border-white/10">
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
