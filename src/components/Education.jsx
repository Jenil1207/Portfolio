import { motion } from 'framer-motion';
import { GraduationCap, Star } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="relative py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">Education</h2>
          <p className="text-white/70 mt-2 max-w-2xl">Where I'm building my foundation.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 max-w-2xl overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-[radial-gradient(400px_200px_at_0%_0%,rgba(99,102,241,0.12),transparent_70%)]" />

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-white/10 border border-white/20 text-indigo-300 shrink-0">
              <GraduationCap size={22} />
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">B.Tech in Computer Engineering</h3>
              <p className="text-indigo-300 font-medium text-sm mt-0.5">
                KJ Somaiya School of Engineering, Mumbai
              </p>
              <p className="text-white/60 text-sm mt-1">
                2nd Year &nbsp;·&nbsp; Expected Graduation: <span className="text-white/80">2028</span>
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="flex items-center gap-1.5 rounded-full px-3 py-1 bg-white/10 border border-white/10">
                  <Star size={13} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-white text-sm font-semibold">9.55</span>
                  <span className="text-white/50 text-xs">CGPA</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
