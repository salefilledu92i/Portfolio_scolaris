import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '#' },
];

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      if (current <= 80) {
        setVisible(true);
      } else if (current > lastScroll) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScroll(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <header
      className="fixed top-4 left-1/2 z-50 w-[90%] max-w-7xl -translate-x-1/2 transition-all duration-500"
      style={{
        transform: `translateX(-50%) translateY(${visible ? '0' : '-120px'})`,
        opacity: visible ? 1 : 0,
      }}
    >
      <nav className="nav-glass flex items-center justify-between rounded-full px-8 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <Link to="/" className="font-sora text-2xl font-bold tracking-tighter text-white">
          NOVA DIGITAL
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ label, to }) => {
            const active = to !== '#' && location.pathname === to;
            return (
              <Link
                key={label}
                to={to}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 ${
                  active ? 'text-primary font-semibold' : 'text-text-secondary hover:text-white'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        <Link
          to="/start"
          className="hidden rounded-full bg-primary-container px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(124,58,237,0.3)] transition-all hover:scale-105 active:scale-95 md:block"
        >
          Start Your Project
        </Link>

        <button
          className="rounded-full border border-glass-border p-2 text-white md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="mt-2 rounded-3xl nav-glass p-6">
          <div className="flex flex-col gap-4">
            {links.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="text-sm font-medium text-text-secondary hover:text-white transition-colors"
              >
                {label}
              </Link>
            ))}
            <Link
              to="/start"
              className="mt-2 rounded-full bg-primary-container px-6 py-3 text-center text-sm font-semibold text-white"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
