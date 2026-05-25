import Navbar from './components/Navbar';
import EnhancedHero from './components/EnhancedHero';
import About from './components/About';
import Projects from './components/Projects';
import Education from './components/Education';
import Certificates from './components/Certificates';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b0d10] text-white selection:bg-teal-300/30">
      <Navbar />

      <main className="pt-16">
        <EnhancedHero />
        <About />
        <Projects />
        <Education />
        <Certificates />
        <Contact />
      </main>

      <footer className="py-10 text-center text-sm text-white/60">
        <p>© 2025 Jenil Bhanushali · Built with React, Tailwind & Framer Motion</p>
      </footer>


    </div>
  );
}
