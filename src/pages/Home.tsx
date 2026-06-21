import { Link } from 'react-router-dom';
import {
  ArrowRight,
  TrendingUp,
  Rocket,
  Users,
  Clock,
  Code,
  Smartphone,
  BarChart3,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import Footer from '../components/Footer';

const clients = ['QUANTUM', 'AETHER', 'SYNERGY', 'LUMINA', 'VERTEX', 'NEXUS', 'ORBIT', 'PULSE'];

const projects = [
  {
    title: 'Ethereal Analytics',
    desc: 'Next-gen data modeling for fintech.',
    tag: 'SaaS Product',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfnt2St7reOji4d0HMTSweMGCdnlIk65CYmImaS7I6qU3REumVeawt_v42njbgsrmNPWhXhFq3LKHOdk3dKntvscMy-VeOenu-YBb-U3nYSIpumsoyI4UAlxfifNSRqIO2Ddfeh1NrxJRs4kQxXiTU1QQ7ThDhd8STSfwdjJbwtQ0ZZSMmcDCperDMhdotKztvQIzG_PHNocnmngxgUNOw1WnBRQyPpQNH395ax1Gg8O1g53BSSHAA05QJmEcKs1XGiICncuSrYrY',
  },
  {
    title: 'Lumina Lifestyle',
    desc: 'Ultra-modern concierge app for luxury travel.',
    tag: 'Mobile App',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBmk06Gq_cdPBahBeUMmi5VRKYz3izix-mlyKKBFzFl1XNTPurv39LM0LlkMyXWLvPffBuxkEP541hrC1-ZRoGAYE0NwLO_buarv26OGmtaCQdrk4MQtMOn0QoFs_71e3NSoBH_CxJ8p9SkDjZdz6lSPQcsnRMNVyW0p92ZLuHj1_lb-r-uJEk66_2N6uQxF1TdsjAnmgxafh1HZ6pz-xAQWe5GIt_d3gieXS-BkX8Y1y-kEP-rY4vowmmQKGtudlWsYnLr8eVcrk',
  },
];

const team = [
  {
    name: 'Marcus Sterling',
    role: 'Chief Architect',
    color: 'text-primary',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPFiayOKJeAdf21B-k9liEbRYvcj7h147Y20adD_-N0jLriyolgGjRskQdPIDnFt3rWlOzEEysuS2oq0R0EHYHasWRp997Wd-tdGquBxCsKaPt6kUfdqXofAnzrNgwgIUehKcqn4b3OXy6noWZv3C_RrDZJ_EHtd_vPPWf-ItvpfpJtJv5Sowdwv8uUHZcj7JrB4EgZPcwjSm0E7wTzN8Tp0tcW8GseCgZJ-yITeal4yEws7A0SLGwDOjUqfPFZ2uVyJq0IeqHpXo',
  },
  {
    name: 'Elena Vance',
    role: 'Creative Director',
    color: 'text-tertiary',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBex9uwVY_kGbwaZ4__eM7DX_fixz__uKyI486W5nmAmyzEpkCX2o9Cd4ZnqedJTVY2veh43NQ_D7iVxos8ZwCG2tQdkCNVAGSijWT0pbOIf3PqpIza1o5hIHwr2SvkXVSc2m-UiHEyDrvsXrxJXN2rd3O53DJLvXhbWV6KZQ1S9TmbxfCC_S53WQNh3iv8rMB-63IKb75zevdKFsd9qqjYFcHdznVAe6xyodIKV9MppP2DxUWsWs5aIhnNk58bEbEiyr6lA3NJITw',
  },
  {
    name: 'Julian Cross',
    role: 'Lead Developer',
    color: 'text-accent-pink',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjrAmGaUb_h-tEPe4QmQ1OjpqfDvt-puwIIdqiCXJ-CIWzE2vyUiWhEtciBgKVdhq8RYt8ZfHaQ1-gFrZqFqu30LhsFiSg39tNLefeAvhhNcRe-AyTu3cYYE3cNYWwDJBuuYPOp5u4nrKZXIW_QXnj65EfHMYb4NYNkW1QtbdgHriP0O7l9vcUqIWLCuLQtk9VEZYtEvVjHNHLS5ZHcHbP3KzNThH5P7AIr6Tl_zGtIAqzWLh0bkfumTkZygaF9wpLcHuxXK5sKcE',
  },
  {
    name: 'Sarah Chen',
    role: 'Strategy Lead',
    color: 'text-secondary',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB94bRKxL0iJl1-yuFLYvLn_hDeJBe_4xXPkmyNq98i1wuidrrFKkMJtBPCQD0ULjLDbz6DBYM9AjgQS1325SOEtJI3ogiMdPzOApVpi9fzz3Z3EQbrdXNnUVU8V0UzWdMA3wjdUaEZLQzpFwJ-6grIHDFPVK909_XCfFRWfcKLneB-33QoJNPBGVwTOIbBk-p88KUsGwlxrNOeHzIZ-ywKr9UtJTmUaNCLOB7X9Y99OyhlPWBRciRiBMHQWumDyaBZPEmnWNWvKg4',
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      {/* Aurora background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="aurora-blob bg-primary-container opacity-20"
          style={{ width: 600, height: 600, top: '-10%', left: '-10%' }}
        />
        <div
          className="aurora-blob bg-tertiary opacity-15"
          style={{ width: 500, height: 500, bottom: '-10%', right: '-5%' }}
        />
      </div>

      {/* Hero */}
      <section className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-8 pt-48 pb-32 lg:grid-cols-12 lg:px-16">
        <div className="space-y-8 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-primary-container/10 px-4 py-2 backdrop-blur-md">
            <Sparkles size={16} className="text-primary" />
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Award Winning Digital Agency
            </span>
          </div>

          <h1 className="font-sora text-5xl font-bold leading-tight tracking-tight text-white lg:text-7xl lg:leading-[1.05]">
            We build{' '}
            <span className="text-gradient">digital products</span>{' '}
            that move businesses forward.
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-text-secondary">
            Custom web solutions, enterprise SaaS, and high-performance mobile applications crafted
            with precision and architectural excellence.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              to="/start"
              className="flex items-center gap-2 rounded-full bg-primary-container px-10 py-4 text-sm font-semibold text-white shadow-[0_20px_40px_rgba(124,58,237,0.25)] transition-all hover:scale-105"
            >
              Start Your Project <ArrowRight size={18} />
            </Link>
            <Link
              to="/projects"
              className="rounded-full border border-glass-border bg-glass-bg px-10 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/5"
            >
              View Our Work
            </Link>
          </div>
        </div>

        <div className="relative hidden lg:col-span-5 lg:block">
          <div className="animate-float glass-card relative z-10 rounded-[32px] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Monthly Performance</p>
                <h3 className="font-sora text-3xl font-bold text-white">+142%</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-glass-border bg-tertiary/20 text-tertiary">
                <TrendingUp size={22} />
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-2 w-full overflow-hidden rounded-full border border-white/5 bg-white/5">
                <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-primary to-tertiary" />
              </div>
              <div className="flex justify-between text-sm text-text-secondary">
                <span>SaaS Growth</span>
                <span>85% Reach</span>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-glass-border pt-8">
              <div className="rounded-2xl border border-glass-border bg-white/5 p-4">
                <div className="text-xs text-text-secondary">Active Users</div>
                <div className="font-sora text-xl font-bold text-white">12.4k</div>
              </div>
              <div className="rounded-2xl border border-glass-border bg-white/5 p-4">
                <div className="text-xs text-text-secondary">Retention</div>
                <div className="font-sora text-xl font-bold text-white">94%</div>
              </div>
            </div>
          </div>
          <div className="absolute -top-12 -right-12 h-64 w-64 animate-pulse rounded-full bg-primary/30 blur-[100px]" />
          <div
            className="absolute -bottom-12 -left-12 h-64 w-64 animate-pulse rounded-full bg-tertiary/30 blur-[100px]"
            style={{ animationDelay: '1s' }}
          />
        </div>
      </section>

      {/* Marquee */}
      <section className="overflow-hidden border-y border-glass-border bg-white/[0.02] py-10 backdrop-blur-[32px]">
        <div className="flex animate-marquee gap-20 whitespace-nowrap">
          {[...clients, ...clients].map((c, i) => (
            <span
              key={i}
              className="font-sora text-2xl font-bold uppercase tracking-widest opacity-20 grayscale transition-all hover:opacity-60 hover:grayscale-0"
            >
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* Stats Bento */}
      <section className="relative z-10 mx-auto max-w-7xl px-8 py-32 md:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="glass-card glass-card-hover flex flex-col justify-between rounded-[32px] p-8 md:col-span-4">
            <Rocket size={36} className="mb-12 text-primary" />
            <div>
              <h4 className="font-sora text-[64px] font-bold leading-none text-white mb-2">120+</h4>
              <p className="text-sm text-text-secondary">Projects Delivered Globally</p>
            </div>
          </div>
          <div className="glass-card glass-card-hover relative overflow-hidden rounded-[32px] p-12 md:col-span-8">
            <div className="relative z-10 flex h-full flex-col justify-center">
              <h4 className="font-sora text-4xl font-semibold text-white mb-4">
                98% Client Satisfaction
              </h4>
              <p className="max-w-md text-text-secondary">
                Our commitment to excellence and architectural precision has made us the trusted
                partner for Fortune 500 companies.
              </p>
            </div>
            <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-primary/10 to-transparent" />
          </div>
          <div className="glass-card glass-card-hover flex items-center gap-6 rounded-[32px] p-8 md:col-span-6">
            <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl border border-glass-border bg-tertiary/10">
              <Users size={30} className="text-tertiary" />
            </div>
            <div>
              <h4 className="font-sora text-3xl font-semibold text-white">15+ Experts</h4>
              <p className="text-sm text-text-secondary">Senior designers and engineers</p>
            </div>
          </div>
          <div className="glass-card glass-card-hover flex items-center gap-6 rounded-[32px] p-8 md:col-span-6">
            <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl border border-glass-border bg-accent-pink/10">
              <Clock size={30} className="text-accent-pink" />
            </div>
            <div>
              <h4 className="font-sora text-3xl font-semibold text-white">8 Years</h4>
              <p className="text-sm text-text-secondary">Of digital innovation mastery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="relative z-10 mx-auto max-w-7xl px-8 py-32 md:px-16">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <h2 className="font-sora text-4xl font-semibold text-white md:text-5xl">
              Selected Projects
            </h2>
            <p className="text-text-secondary">A glimpse into our architectural achievements.</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-glass-border bg-glass-bg p-1 backdrop-blur-md">
            {['All', 'Websites', 'SaaS', 'Mobile'].map((f, i) => (
              <button
                key={f}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  i === 0
                    ? 'bg-primary text-on-primary shadow-lg'
                    : 'text-white hover:bg-white/5'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {projects.map(({ title, desc, tag, img }) => (
            <div key={title} className="group cursor-pointer">
              <div className="relative mb-6 overflow-hidden rounded-[32px] border border-glass-border bg-surface-container shadow-[0_20px_50px_rgba(0,0,0,0.5)] aspect-[4/3]">
                <img
                  src={img}
                  alt={title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-surface/80 to-transparent p-8 opacity-0 backdrop-blur-[4px] transition-opacity group-hover:opacity-100">
                  <span className="rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-on-primary shadow-lg">
                    {tag}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between px-2">
                <div>
                  <h3 className="font-sora text-2xl font-semibold text-white mb-1">{title}</h3>
                  <p className="text-sm text-text-secondary">{desc}</p>
                </div>
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-glass-border backdrop-blur-md transition-all group-hover:border-primary group-hover:bg-primary">
                  <ArrowUpRight size={20} className="transition-colors group-hover:text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <Link
            to="/projects"
            className="glass-card flex items-center gap-3 rounded-full px-12 py-5 text-sm font-semibold text-white transition-all hover:border-primary/40 shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
          >
            Discover More Projects <Sparkles size={18} />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="relative z-10 border-y border-glass-border bg-surface-container-lowest/50 py-32 backdrop-blur-[32px]">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="mb-20 space-y-4 text-center">
            <h2 className="font-sora text-4xl font-semibold text-white md:text-5xl">Our Expertise</h2>
            <p className="mx-auto max-w-2xl text-text-secondary">
              We don't just build, we architect digital ecosystems designed for scale and performance.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                icon: <Code size={28} />,
                title: 'Web Architecture',
                desc: 'High-performance React & Next.js builds that scale to millions of users.',
                color: 'text-primary',
                bg: 'bg-primary/10',
                hoverBorder: 'hover:border-primary/40',
                linkColor: 'text-primary',
              },
              {
                icon: <Smartphone size={28} />,
                title: 'Mobile Mastery',
                desc: 'Native-feeling cross-platform apps built with Flutter and React Native.',
                color: 'text-tertiary',
                bg: 'bg-tertiary/10',
                hoverBorder: 'hover:border-tertiary/40',
                linkColor: 'text-tertiary',
              },
              {
                icon: <BarChart3 size={28} />,
                title: 'UI/UX Strategy',
                desc: 'Psychology-driven design that prioritizes conversion and emotional resonance.',
                color: 'text-accent-pink',
                bg: 'bg-accent-pink/10',
                hoverBorder: 'hover:border-accent-pink/40',
                linkColor: 'text-accent-pink',
              },
            ].map(({ icon, title, desc, color, bg, hoverBorder, linkColor }) => (
              <div
                key={title}
                className={`glass-card group rounded-[32px] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all ${hoverBorder}`}
              >
                <div
                  className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-glass-border ${bg} ${color} transition-all group-hover:scale-110`}
                >
                  {icon}
                </div>
                <h3 className="font-sora text-2xl font-semibold text-white mb-4">{title}</h3>
                <p className="text-text-secondary mb-8">{desc}</p>
                <Link
                  to="/services"
                  className={`inline-flex items-center gap-2 font-semibold transition-all ${linkColor} group-hover:gap-4`}
                >
                  Learn more <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative z-10 mx-auto max-w-7xl px-8 py-32 md:px-16">
        <div className="mb-20 space-y-4 text-center">
          <h2 className="font-sora text-4xl font-semibold text-white md:text-5xl">Meet The Experts</h2>
          <p className="mx-auto max-w-xl text-text-secondary">
            The visionary minds behind the architecture.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map(({ name, role, color, img }) => (
            <div
              key={name}
              className="group relative overflow-hidden rounded-[32px] border border-glass-border bg-surface-container aspect-[3/4] shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <img
                src={img}
                alt={name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 transition-transform duration-500 group-hover:-translate-y-3">
                <h4 className="font-sora text-xl font-bold text-white">{name}</h4>
                <p className={`text-sm font-medium ${color}`}>{role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 mx-auto max-w-7xl px-8 py-32 md:px-16">
        <div className="relative overflow-hidden rounded-[48px] border border-glass-border bg-glass-bg p-12 text-center backdrop-blur-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] md:p-24">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-tertiary/20" />
          <div className="relative z-10 mx-auto max-w-3xl space-y-8">
            <h2 className="font-sora text-4xl font-bold text-white md:text-6xl">
              Ready to build something extraordinary?
            </h2>
            <p className="text-lg text-text-secondary">
              Transform your vision into a world-class digital product. Let's engineer your future today.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 pt-8 sm:flex-row">
              <Link
                to="/start"
                className="rounded-full bg-primary-container px-12 py-5 text-sm font-semibold text-white shadow-[0_20px_40px_rgba(124,58,237,0.3)] transition-all hover:scale-105"
              >
                Book a Free Consultation
              </Link>
              <a
                href="#"
                className="rounded-full border border-white/20 bg-white/5 px-12 py-5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/10"
              >
                Download Portfolio
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
