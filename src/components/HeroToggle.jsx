import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Cpu, AlertTriangle, X } from 'lucide-react';

export default function HeroToggle({ version, onSwitch }) {
  const [showWarning, setShowWarning] = useState(false);

  const isNew = version === 'new';

  const handleToggleClick = () => {
    if (isNew) {
      // Switching TO old (heavy) version — warn first
      setShowWarning(true);
    } else {
      // Switching back to new (light) version — no warning needed
      onSwitch('new');
    }
  };

  const handleConfirm = () => {
    setShowWarning(false);
    onSwitch('spline');
  };

  return (
    <>
      {/* Floating toggle pill — fixed bottom-right */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={handleToggleClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2.5 rounded-full border border-white/15 bg-black/70 backdrop-blur-md px-4 py-2.5 text-sm font-medium text-white shadow-xl shadow-black/40"
          title={isNew ? 'Switch to 3D Spline hero (heavy)' : 'Switch to lightweight canvas hero'}
        >
          {isNew ? (
            <>
              <Zap size={15} className="text-teal-300" />
              <span className="text-white/80">Lite Mode</span>
              <span className="ml-1 h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_6px_2px_rgba(52,211,153,0.6)]" />
            </>
          ) : (
            <>
              <Cpu size={15} className="text-fuchsia-400" />
              <span className="text-white/80">3D Mode</span>
              <span className="ml-1 h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_6px_2px_rgba(232,121,249,0.6)]" />
            </>
          )}
        </motion.button>
      </div>

      {/* Warning Modal */}
      <AnimatePresence>
        {showWarning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowWarning(false)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#111318] shadow-2xl p-6"
            >
              {/* Close */}
              <button
                onClick={() => setShowWarning(false)}
                className="absolute top-4 right-4 text-white/40 hover:text-white/80 transition"
              >
                <X size={18} />
              </button>

              {/* Icon */}
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 mb-4">
                <AlertTriangle size={22} className="text-amber-400" />
              </div>

              <h3 className="text-white font-semibold text-lg">Switch to 3D Mode?</h3>
              <p className="mt-2 text-white/60 text-sm leading-relaxed">
                The <span className="text-fuchsia-300 font-medium">3D Spline mode</span> loads a full WebGL scene with real-time rendering. This will use significantly more <span className="text-amber-300">CPU and RAM</span> and may cause lag on lower-end devices or browsers.
              </p>

              <ul className="mt-4 space-y-2 text-sm text-white/50">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  Downloads ~5–10 MB of 3D assets
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  Activates GPU-accelerated WebGL rendering
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  May cause Chrome to slow down while active
                </li>
              </ul>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowWarning(false)}
                  className="flex-1 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-white text-sm font-medium py-2.5 transition"
                >
                  Stay on Lite Mode
                </button>
                <button
                  onClick={handleConfirm}
                  className="flex-1 rounded-lg bg-fuchsia-600/80 hover:bg-fuchsia-500 text-white text-sm font-semibold py-2.5 shadow-lg shadow-fuchsia-500/20 transition"
                >
                  Yes, switch to 3D
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
