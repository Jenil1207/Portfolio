import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import ResumeButton from './ResumeButton';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Darken navbar background when user scrolls down
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'Home',         href: '#home' },
    { label: 'About',        href: '#about' },
    { label: 'Projects',     href: '#projects' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Contact',      href: '#contact' },
  ];

  // Smooth-scroll with fixed navbar offset (64 px)
  const handleNav = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'backdrop-blur-md bg-black/50 border-white/10'
          : 'backdrop-blur-sm bg-black/20 border-white/5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#home"
            onClick={(e) => handleNav(e, '#home')}
            className="text-white font-semibold tracking-tight"
          >
            <span className="text-teal-300">/</span>jenil.b
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className="text-sm text-white/70 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded px-1"
              >
                {item.label}
              </a>
            ))}
            <ResumeButton />
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-white/90 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  className="block w-full rounded-md px-3 py-2 text-white/90 hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="px-3">
                <ResumeButton />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
