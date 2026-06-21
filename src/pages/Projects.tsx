import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Droplets } from 'lucide-react';
import Footer from '../components/Footer';

const filters = ['All', 'Web', 'SaaS', 'Mobile', 'Strategy'];

const projects = [
  {
    id: 1,
    title: 'Aether Vision',
    desc: 'Next-gen infrastructure monitoring for the autonomous economy.',
    tag: 'SaaS • AI Cloud',
    category: 'SaaS',
    featured: true,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeVRZKZQ2ByDBJ9GikUoDQTEtMPNLF4gmbGHXvCuwoB7v3b0wrkT3_LrVz75MyA0fbB6QymCFJBeQvyC0eTNiClkEybw6OIYHaaT2Paxgf0eYQPjZ4hmuFCQtnENUtP_yyEPj7noSL9myCmVMPTDp4vHS_rSzvpJrJEUQlN8Lfb-ZNfFzsSea_fNEvTEUeLM9-TOnR3u09UY8knI7p82eW7RbraRnpi5YDDqeNzH7fTU6ayN4qFrxeNvZAVFv28eEQ_WjrDOedNwg',
    tagColor: 'bg-primary/20 border-primary/30 text-primary',
  },
  {
    id: 2,
    title: 'Lumina Wallet',
    desc: 'Redefining high-frequency trading through a minimalist mobile experience.',
    tag: 'Mobile • Fintech',
    category: 'Mobile',
    featured: false,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2FlFbRuJdKclzYqqmd27_HmpuyXBguKoqNbDt2YGtc6FLU0s8Qyvr8wQZIFLgMNZaZPkD5eHY0tmix6y2UI5A5H98rqzAZ4YHvxQNebzILWwDTsP_wMBfTSMxX8wXSUm--MLg8CWN5JappC1Rqr7k_SKu8EBuShzGK6JovHARHB-cTEzGojD3ROTwhgfAH_0Nxz9EEF6AtNvToxD_-VElRIDJtJDSVxVvF8Pm69bRZ2NMJ5mz7Oey8FfWAJxvmuM9pfzKBsyib3c',
    tagColor: 'bg-tertiary/20 border-tertiary/30 text-tertiary',
  },
  {
    id: 3,
    title: 'Monolith Spaces',
    desc: 'Redefining architectural excellence in luxury real estate.',
    tag: 'Web • Architecture',
    category: 'Web',
    featured: false,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALhoVYz1azy91k8wF_aJ5RKINr02Y7JxZvec8vDREx-OTQHlh3I_SjYgiIaceloC4tB5vpftdZPmR9O1CyJ6AvkOW51KXhl0vH5Fs8bDBzsFP31ytzgNBssEI4Z6qtl6Hb1LKbNk_J5mWKPuF0jshwkKC6dqSDoM0lPVyybAl3_nG0jysyJU7Hh2HeNSr_60Cx1GgYhn_nGu1mmVEGB7QuQ7Eqtp4k5hCfIMcq73m2PsVrBYPv6zP_pV27_URKwrbSC0JliihSo34',
    tagColor: 'bg-white/10 border-white/20 text-white',
  },
  {
    id: 4,
    title: 'Genesis Core',
    desc: 'An experimental WebGL platform exploring the intersection of generative art and digital identity.',
    tag: 'Web • Experimental',
    category: 'Web',
    featured: false,
    isSpecial: true,
    tagColor: 'bg-primary/20 border-primary/30 text-primary',
  },
  {
    id: 5,
    title: 'Nexus Node',
    desc: 'Cutting-edge infrastructure platform with enterprise-grade reliability.',
    tag: 'Infrastructure',
    category: 'SaaS',
    featured: false,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB36MeKW9F7AZZTyaQcV0n86QYRSkdm5KqCrzBsxa8YwnBrXGTWEoZprnubH_8F2gHkpHKOjBE-vWcSmmixfwCa4J7gaQ7r6zqO5ws2pCDOraalxeFhHQqNUyA33vOdPrXeRrmEpgfvYyhfS2oOP2Bz1u7N14SpA1QlCAjeFz8Ch5TDLpcejmk0LFmX89N51XivErB2cFe70212ZhENYZUajghJId-3qEN3krRMutR06k_bfNaHF8XIOotG-5etuAvpBKcIZm6Vx5E',
    tagColor: 'bg-accent-pink/20 border-accent-pink/30 text-accent-pink',
  },
  {
    id: 6,
    title: 'Orizon Brand',
    desc: 'Comprehensive brand identity system for a next-generation tech company.',
    tag: 'Brand Identity',
    category: 'Strategy',
    featured: false,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmox9WZd-AIah30IAHSkQzq_LHvx4QASnXcefQ4VxvH0LWzzK36lLN0MXsSYc7u9lAsGBBeCXuteTohzlv-zERX2ULKmmfK3D4B6TvNvHl0tKjTgIRYFj_0uXweISMoC9icplnzxFyRvwaSeBbs1MoZZuL-Z5DOL-T_q7s00gnUGwYV9pVwjNnnlfrilbjG7oh0ZZOn0bAKmegr7AgyzrlE_BvyCRdTScWVcesTgBKfx36pV0Xze86UlF8H6yetZ1aI0kQBQjHJU0',
    tagColor: 'bg-tertiary/20 border-tertiary/30 text-tertiary',
  },
  {
    id: 7,
    title: 'Vortex Data',
    desc: 'Enterprise analytics platform with real-time data visualization.',
    tag: 'SaaS • Analytics',
    category: 'SaaS',
    featured: false,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmaIy1AwfCU72Wptc3qoUlgqE_6x3XWwOuu9J1TjLPZeUkXt2e9h7yB5eaORV2DKWYR5DrxWz7mGBaG6Y0oWtsXafFDUFg_tugOAUJLOyNKvM8k8wRhXuWGQ9JwgOShrGMVBp4VkxCY9wsUx0c1N-uaN9joYr-uxkdxy6frLlhv5rfZoboS3EEcymosrCfBDrNOynX8p4TquQM0i1ZP1NeAbGS4PxtH7-r6DlOovNnsaX52h_MZMjoySSvt7BS2gBOovz6yUSm-TE',
    tagColor: 'bg-primary/20 border-primary/30 text-primary',
  },
];

export default function Projects() {
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="aurora-blob bg-primary-container opacity-20"
          style={{ width: 600, height: 600, top: '-10%', left: '-10%' }}
        />
        <div
          className="aurora-blob bg-tertiary opacity-15"
          style={{ width: 500, height: 500, bottom: '-10%', right: '-10%' }}
        />
      </div>

      <main className="relative z-10 mx-auto max-w-7xl px-8 pt-48 pb-32 md:px-16">
        {/* Header */}
        <header className="mb-20 space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Our Portfolio
            </span>
          </div>
          <h1 className="font-sora text-5xl font-bold tracking-tight text-white md:text-7xl">
            Our <span className="text-gradient">Masterpieces</span>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-text-secondary">
            A collection of digital experiences that redefine industry standards. We blend
            high-performance engineering with visionary design.
          </p>
        </header>

        {/* Filters */}
        <div className="mb-16 flex flex-wrap gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full border px-8 py-3 text-sm font-medium transition-all ${
                active === f
                  ? 'border-transparent bg-gradient-to-r from-primary-container to-secondary-container text-white shadow-lg'
                  : 'border-glass-border bg-glass-bg text-text-secondary hover:border-primary/40 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {filtered.map((project, index) => {
            if (project.featured) {
              return (
                <div
                  key={project.id}
                  className="glass-card group relative overflow-hidden rounded-[32px] md:col-span-8"
                >
                  <div className="relative aspect-video w-full">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-8 md:p-12">
                    <div className="space-y-3">
                      <span
                        className={`inline-block rounded-md border px-3 py-1 text-xs font-bold uppercase ${project.tagColor}`}
                      >
                        {project.tag}
                      </span>
                      <h3 className="font-sora text-3xl font-bold text-white md:text-4xl">
                        {project.title}
                      </h3>
                      <p className="max-w-lg text-sm text-text-secondary">{project.desc}</p>
                    </div>
                    <a
                      href="#"
                      className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border border-glass-border bg-white/5 backdrop-blur transition-colors hover:bg-primary"
                    >
                      <ArrowUpRight size={22} className="text-white" />
                    </a>
                  </div>
                </div>
              );
            }

            if (project.isSpecial) {
              return (
                <div
                  key={project.id}
                  className="glass-card group overflow-hidden rounded-[32px] p-1 md:col-span-6"
                >
                  <div className="flex h-full flex-col items-center justify-center rounded-[30px] bg-surface-container-lowest p-8 text-center">
                    <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-primary/20 bg-primary/10">
                      <Droplets size={40} className="text-primary" />
                    </div>
                    <h3 className="font-sora mb-4 text-2xl font-bold text-white">{project.title}</h3>
                    <p className="mb-8 max-w-xs text-sm leading-relaxed text-text-secondary">
                      {project.desc}
                    </p>
                    <button className="rounded-full bg-white px-10 py-4 text-sm font-bold text-background transition-all hover:bg-primary hover:text-white">
                      Explore Experience
                    </button>
                  </div>
                </div>
              );
            }

            const colSpan =
              index % 3 === 0 ? 'md:col-span-4' : index % 3 === 1 ? 'md:col-span-4' : 'md:col-span-4';

            return (
              <div
                key={project.id}
                className={`glass-card glass-card-hover group relative overflow-hidden rounded-[32px] ${colSpan}`}
              >
                {project.img && (
                  <div className="relative aspect-square">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                  </div>
                )}
                <div className="p-6">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      project.tagColor.split(' ').pop()
                    }`}
                  >
                    {project.tag}
                  </span>
                  <h3 className="font-sora mt-2 text-xl font-bold text-white">{project.title}</h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <section className="mt-32 overflow-hidden rounded-[48px] border border-glass-border bg-gradient-to-br from-primary/10 to-tertiary/10 p-12 text-center md:p-24 relative">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-0 top-0 h-64 w-64 bg-primary opacity-10 blur-[100px]" />
            <div className="absolute bottom-0 right-0 h-64 w-64 bg-tertiary opacity-10 blur-[100px]" />
          </div>
          <div className="relative z-10 space-y-8">
            <h2 className="font-sora text-4xl font-bold text-white md:text-5xl">
              Have a visionary project?
            </h2>
            <p className="mx-auto max-w-xl text-lg text-text-secondary">
              We're always looking for the next challenge. Let's build something that makes the future
              feel like today.
            </p>
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              <Link
                to="/start"
                className="rounded-full bg-primary-container px-10 py-5 text-base font-bold text-white shadow-[0_20px_40px_rgba(124,58,237,0.3)] transition-all hover:scale-105"
              >
                Start Your Journey
              </Link>
              <Link
                to="/services"
                className="rounded-full border border-glass-border bg-glass-bg px-10 py-5 text-base font-bold text-white backdrop-blur-md transition-all hover:bg-white/5"
              >
                View Process
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
