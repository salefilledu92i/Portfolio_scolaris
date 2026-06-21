import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full rounded-t-[48px] border-t border-glass-border bg-glass-bg backdrop-blur-[32px]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-12 px-8 py-20 md:grid-cols-4 md:px-16">
        <div className="col-span-2 space-y-6 md:col-span-1">
          <Link to="/" className="block font-sora text-2xl font-bold tracking-tighter text-white">
            NOVA DIGITAL
          </Link>
          <p className="text-sm leading-relaxed text-text-secondary">
            Precision-engineered digital products for visionary brands worldwide.
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-glass-border text-text-secondary transition-all hover:border-primary hover:bg-primary hover:text-white"
            >
              <Globe size={18} />
            </a>
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-glass-border text-text-secondary transition-all hover:border-primary hover:bg-primary hover:text-white"
            >
              <Mail size={18} />
            </a>
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-glass-border text-text-secondary transition-all hover:border-primary hover:bg-primary hover:text-white"
            >
              <MapPin size={18} />
            </a>
          </div>
        </div>

        <div className="space-y-6">
          <h5 className="text-xs font-bold uppercase tracking-widest text-white">Agency</h5>
          <ul className="space-y-4 text-sm text-text-secondary">
            {['About Us', 'Our Process', 'Careers', 'Press'].map((item) => (
              <li key={item}>
                <a href="#" className="transition-colors hover:text-white">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <h5 className="text-xs font-bold uppercase tracking-widest text-white">Services</h5>
          <ul className="space-y-4 text-sm text-text-secondary">
            {['Web Development', 'SaaS Design', 'Mobile Apps', 'Brand Strategy'].map((item) => (
              <li key={item}>
                <a href="#" className="transition-colors hover:text-white">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <h5 className="text-xs font-bold uppercase tracking-widest text-white">Contact</h5>
          <ul className="space-y-4 text-sm text-text-secondary">
            <li>hello@nova-digital.agency</li>
            <li>+1 (555) 000-1234</li>
          </ul>
          <div className="flex flex-wrap gap-2">
            {['React', 'TypeScript', 'Next.js', 'Node.js', 'Three.js'].map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-glass-border bg-surface-container px-3 py-1 text-xs text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-glass-border px-8 py-8 text-xs text-text-secondary md:flex-row md:px-16">
        <span>© 2024 NOVA DIGITAL. All rights reserved.</span>
        <div className="flex gap-8">
          <a href="#" className="transition-colors hover:text-white">Privacy Policy</a>
          <a href="#" className="transition-colors hover:text-white">Terms of Service</a>
          <a href="#" className="transition-colors hover:text-white">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
