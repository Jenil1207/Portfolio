import { useState } from 'react';
import { ExternalLink, X, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import oracleCert from './image.png';

// CHANGE CERTIFICATES HERE — add more objects to this array
const certs = [
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    org: 'Oracle',
    validity: 'Valid till Oct 31, 2027',
    // Save your certificate image as public/oracle-cert.png
    image: oracleCert,
  },
];

export default function Certificates() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="certificates" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">Certificates</h2>
          <p className="text-white/70 mt-2 max-w-2xl">
            Credentials I've earned along the way. Click any card to view the certificate.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((c, i) => (
            <motion.article
              key={c.title}
              onClick={() => setSelected(c)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.015 }}
              className="group relative rounded-xl border border-white/10 bg-white/5 p-5 overflow-hidden cursor-pointer hover:border-teal-400/40 transition-colors"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'radial-gradient(500px 220px at 0% 0%, rgba(56,189,248,0.15), transparent 60%)' }}
              />
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-white/10 border border-white/20 text-teal-300 shrink-0">
                  <Award size={18} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-white font-medium text-sm leading-snug">{c.title}</h3>
                  <p className="text-white/60 text-xs mt-1">{c.org}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex w-fit rounded-md bg-white/10 px-2 py-1 text-xs text-white/60">
                  {c.validity}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-teal-300 group-hover:text-teal-200">
                  View <ExternalLink size={12} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#0b0d10]"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-black/60 text-white hover:bg-white/20 transition"
              >
                <X size={18} />
              </button>
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-auto object-contain"
              />
              <div className="p-4 border-t border-white/10">
                <p className="text-white font-medium text-sm">{selected.title}</p>
                <p className="text-white/50 text-xs mt-1">{selected.org} · {selected.validity}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
