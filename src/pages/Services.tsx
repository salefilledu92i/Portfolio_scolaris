import { Link } from 'react-router-dom';
import {
  Code2,
  Share2,
  Smartphone,
  Layers,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import Footer from '../components/Footer';

const processSteps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'Deep dive into your business logic and technical constraints.',
  },
  {
    num: '02',
    title: 'Blueprint',
    desc: 'System architecture and UX wireframing with surgical precision.',
  },
  {
    num: '03',
    title: 'Execute',
    desc: 'Rapid, iterative development using state-of-the-art tech stacks.',
  },
  {
    num: '04',
    title: 'Scale',
    desc: 'Continuous optimization and proactive system maintenance.',
  },
];

export default function Services() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      {/* Aurora blobs */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="aurora-blob bg-primary-container opacity-20"
          style={{ width: 500, height: 500, top: '-5%', left: '-8%' }}
        />
        <div
          className="aurora-blob bg-tertiary opacity-15"
          style={{ width: 400, height: 400, bottom: '10%', right: '-5%' }}
        />
      </div>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-7xl px-8 pt-48 pb-24 text-center md:px-16">
        <div className="mb-8 inline-flex items-center gap-3">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Our Expertise
          </span>
        </div>
        <h1 className="font-sora text-5xl font-bold tracking-tight text-white md:text-7xl">
          Architecting{' '}
          <span className="text-gradient">Innovation</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary">
          End-to-end digital solutions for the next generation of industry leaders. We blend
          high-index crystal aesthetics with surgical precision engineering.
        </p>
      </section>

      {/* Services Bento Grid */}
      <section className="relative z-10 mx-auto max-w-7xl px-8 py-16 md:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {/* Web Development - Large */}
          <div className="glass-card glass-card-hover group relative overflow-hidden rounded-[32px] p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10">
              <Code2 size={26} className="text-primary" />
            </div>
            <h3 className="font-sora text-4xl font-bold text-white mb-4">Web Development</h3>
            <p className="mb-8 text-text-secondary leading-relaxed max-w-sm">
              High-performance digital experiences built with a focus on speed, scalability, and
              semantic architecture. From custom React ecosystems to headless commerce.
            </p>
            <ul className="mb-10 space-y-3">
              {['Next.js & Server-Side Rendering', 'Edge Runtime Optimization', 'Real-time Data Syncing'].map(
                (item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 size={15} className="flex-shrink-0 text-tertiary" />
                    {item}
                  </li>
                )
              )}
            </ul>

            {/* Score widget */}
            <div className="rounded-2xl border border-glass-border bg-surface-container-lowest p-6">
              <div className="mb-3 flex items-baseline gap-2">
                <span className="font-sora text-4xl font-bold text-white">99</span>
                <span className="text-lg text-text-secondary">/100</span>
              </div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-text-secondary">
                Core Web Vitals
              </p>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-tertiary"
                  style={{ width: '99%' }}
                />
              </div>
            </div>
          </div>

          {/* UI/UX Strategy */}
          <div className="glass-card glass-card-hover group relative overflow-hidden rounded-[32px] p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-pink/30 bg-accent-pink/10">
              <Share2 size={26} className="text-accent-pink" />
            </div>
            <h3 className="font-sora text-3xl font-bold text-white mb-4">UI/UX Strategy</h3>
            <p className="mb-8 text-text-secondary leading-relaxed">
              Design systems that bridge the gap between human intuition and futuristic digital
              aesthetics. Glassmorphism 2.0 at its peak.
            </p>

            <div className="mb-8 space-y-4">
              {[
                { label: 'Accessibility', value: 'AAA Standard', color: 'text-accent-pink' },
                { label: 'Visual Finish', value: 'Crystal-High', color: 'text-accent-pink' },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between border-b border-glass-border pb-4">
                  <span className="text-sm text-text-secondary">{label}</span>
                  <span className={`text-sm font-bold ${color}`}>{value}</span>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="UI/UX Design"
                className="h-40 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Mobile Mastery */}
          <div className="glass-card glass-card-hover group rounded-[32px] p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-tertiary/30 bg-tertiary/10">
              <Smartphone size={26} className="text-tertiary" />
            </div>
            <h3 className="font-sora text-3xl font-bold text-white mb-4">Mobile Mastery</h3>
            <p className="mb-8 text-text-secondary leading-relaxed">
              Native and cross-platform applications with zero-latency interactions and fluid motion.
            </p>
            <div className="flex flex-wrap gap-2">
              {['SwiftUI', 'Flutter', 'Kotlin', 'React Native'].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-glass-border bg-surface-container px-4 py-1.5 text-xs font-medium text-text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* SaaS Architecture */}
          <div className="glass-card glass-card-hover group relative overflow-hidden rounded-[32px] p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10">
              <Layers size={26} className="text-primary" />
            </div>
            <h3 className="font-sora text-4xl font-bold text-white mb-4">SaaS Architecture</h3>
            <p className="mb-8 text-text-secondary leading-relaxed max-w-xs">
              Building the backbones of tomorrow's software. Secure, modular, and designed to scale
              from zero to millions of users seamlessly.
            </p>

            <Link
              to="/projects"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all hover:gap-4"
            >
              View Case Studies <ArrowRight size={16} />
            </Link>

            {/* Architecture health badge */}
            <div className="flex items-center justify-end">
              <div className="rounded-2xl border border-glass-border bg-surface-container-lowest p-6 text-right">
                <p className="mb-1 text-xs text-text-secondary">Architecture Health</p>
                <p className="font-sora text-2xl font-bold text-tertiary">Stable</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The NOVA Process */}
      <section className="relative z-10 mx-auto max-w-7xl px-8 py-32 md:px-16">
        <h2 className="font-sora mb-24 text-center text-4xl font-semibold text-white md:text-5xl">
          The NOVA Process
        </h2>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {processSteps.map(({ num, title, desc }) => (
            <div key={num} className="group text-center">
              <p className="font-sora mb-4 text-7xl font-bold text-white/10 transition-colors group-hover:text-white/20">
                {num}
              </p>
              <h3 className="font-sora mb-3 text-2xl font-bold text-white">{title}</h3>
              <p className="text-sm leading-relaxed text-text-secondary">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 mx-auto max-w-7xl px-8 pb-32 md:px-16">
        <div className="relative overflow-hidden rounded-[48px] border border-glass-border bg-gradient-to-br from-primary/10 to-tertiary/10 p-12 text-center md:p-24">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-0 top-0 h-64 w-64 bg-primary opacity-10 blur-[100px]" />
            <div className="absolute bottom-0 right-0 h-64 w-64 bg-tertiary opacity-10 blur-[100px]" />
          </div>
          <div className="relative z-10 space-y-6">
            <h2 className="font-sora text-4xl font-bold text-white md:text-5xl">
              Ready to build the future?
            </h2>
            <p className="mx-auto max-w-xl text-lg text-text-secondary">
              Let's discuss how our digital architecture can accelerate your growth and dominate your
              industry sector.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
              <Link
                to="/start"
                className="rounded-full bg-primary-container px-10 py-4 text-sm font-semibold text-white shadow-[0_20px_40px_rgba(124,58,237,0.3)] transition-all hover:scale-105"
              >
                Schedule a Consultation
              </Link>
              <Link
                to="/projects"
                className="rounded-full border border-glass-border bg-glass-bg px-10 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/5"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
