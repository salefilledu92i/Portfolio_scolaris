import { useState } from 'react';
import { Globe, Smartphone, Palette, Sparkles, Mail, Phone, Rocket } from 'lucide-react';
import Footer from '../components/Footer';

const projectTypes = [
  { label: 'Web App', icon: Globe, color: 'text-primary' },
  { label: 'Mobile', icon: Smartphone, color: 'text-tertiary' },
  { label: 'Branding', icon: Palette, color: 'text-accent-pink' },
  { label: 'AI / Web3', icon: Sparkles, color: 'text-secondary' },
];

export default function Contact() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="aurora-blob bg-primary-container opacity-15"
          style={{ width: '100vw', height: '100vh', top: 0, left: 0, background: 'radial-gradient(circle at 10% 10%, rgba(124,58,237,0.15) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(47,217,244,0.15) 0%, transparent 40%)' }}
        />
      </div>

      <main className="relative z-10 mx-auto max-w-7xl px-8 pt-40 pb-20 md:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">

          {/* Form */}
          <div className="space-y-12 lg:col-span-7">
            <header className="space-y-4">
              <span className="inline-flex items-center rounded-full border border-primary-container/30 bg-primary-container/20 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
                Onboarding Journey
              </span>
              <h1 className="font-sora text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
                Let's Build the{' '}
                <span className="text-gradient">Future</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-text-secondary">
                Tell us about your vision, and we'll engineer the reality. Your digital masterpiece
                begins with a single conversation.
              </p>
            </header>

            <div className="glass-card relative overflow-hidden rounded-[32px] p-8 md:p-12">
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-tertiary opacity-60" />

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-tertiary/10">
                    <Rocket size={40} className="text-tertiary" />
                  </div>
                  <h3 className="font-sora mb-4 text-3xl font-bold text-white">
                    Mission Launched!
                  </h3>
                  <p className="max-w-sm text-text-secondary">
                    Thank you! Our architects will reach out within 4 hours. Get ready to build
                    something extraordinary.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Step 1 */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-container text-sm font-bold text-white">
                        1
                      </div>
                      <h3 className="font-sora text-2xl font-semibold text-white">
                        Who are we building for?
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-text-secondary">Full Name</label>
                        <input
                          type="text"
                          placeholder="John Doe"
                          required
                          className="w-full rounded-xl border border-glass-border bg-[#0A0C1F] px-4 py-3 text-white outline-none placeholder:text-text-secondary/30 focus:ring-2 focus:ring-tertiary/50 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-text-secondary">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="john@company.com"
                          required
                          className="w-full rounded-xl border border-glass-border bg-[#0A0C1F] px-4 py-3 text-white outline-none placeholder:text-text-secondary/30 focus:ring-2 focus:ring-tertiary/50 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-container text-sm font-bold text-white">
                        2
                      </div>
                      <h3 className="font-sora text-2xl font-semibold text-white">The Vision</h3>
                    </div>
                    <div className="space-y-4">
                      <label className="text-sm font-medium text-text-secondary">Project Type</label>
                      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                        {projectTypes.map(({ label, icon: Icon, color }) => (
                          <button
                            key={label}
                            type="button"
                            onClick={() => setSelectedType(label)}
                            className={`group rounded-xl border p-4 text-center transition-all ${
                              selectedType === label
                                ? 'border-primary bg-primary/10'
                                : 'border-glass-border hover:border-primary/50'
                            }`}
                          >
                            <Icon size={24} className={`mx-auto mb-2 ${color}`} />
                            <span className="text-xs text-text-secondary group-hover:text-white">
                              {label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-secondary">Budget Range</label>
                      <select className="w-full rounded-xl border border-glass-border bg-[#0A0C1F] px-4 py-3 text-white outline-none focus:ring-2 focus:ring-tertiary/50 transition-all">
                        <option>$10k - $25k</option>
                        <option>$25k - $50k</option>
                        <option>$50k - $100k</option>
                        <option>$100k+</option>
                      </select>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-container text-sm font-bold text-white">
                        3
                      </div>
                      <h3 className="font-sora text-2xl font-semibold text-white">Details</h3>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-secondary">
                        Tell us about your goals
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Share your vision, challenges, and must-have features..."
                        className="w-full resize-none rounded-xl border border-glass-border bg-[#0A0C1F] px-4 py-3 text-white outline-none placeholder:text-text-secondary/30 focus:ring-2 focus:ring-tertiary/50 transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-container to-secondary-container py-4 text-sm font-bold uppercase tracking-wider text-white transition-all hover:shadow-[0_0_30px_rgba(124,58,237,0.3)] disabled:opacity-60"
                  >
                    {submitting ? (
                      'Engineering Your Success...'
                    ) : (
                      <>
                        Launch Project <Rocket size={18} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="sticky top-32 space-y-8 lg:col-span-5">
            {/* Agency Pulse */}
            <div className="glass-card rounded-[32px] border-l-4 border-l-tertiary p-8">
              <div className="mb-6 flex items-center justify-between">
                <h4 className="font-sora text-2xl font-semibold text-white">Agency Pulse</h4>
                <span className="rounded-full bg-tertiary/10 px-3 py-1 text-xs font-bold text-tertiary">
                  LIVE
                </span>
              </div>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Success Rate</span>
                  <span className="font-sora text-3xl font-bold text-white">98/100</span>
                </div>
                <div className="relative h-12 overflow-hidden rounded-lg">
                  <div className="absolute inset-0 flex items-end gap-1 px-1">
                    {[4, 8, 6, 10, 12].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-sm bg-tertiary transition-all"
                        style={{ height: `${h * 8}px`, opacity: 0.2 + i * 0.2 }}
                      />
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-surface-container p-4">
                    <div className="font-sora text-2xl font-bold text-primary">14</div>
                    <div className="text-xs text-text-secondary">Current Sprints</div>
                  </div>
                  <div className="rounded-2xl bg-surface-container p-4">
                    <div className="font-sora text-2xl font-bold text-tertiary">03</div>
                    <div className="text-xs text-text-secondary">Slots Available</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="glass-card space-y-8 rounded-[32px] p-8">
              <div className="space-y-4">
                <h5 className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Direct Contact
                </h5>
                <div className="group flex cursor-pointer items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-container/20 transition-all group-hover:bg-primary-container">
                    <Mail size={20} className="text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">hello@nova.digital</div>
                    <div className="text-xs text-text-secondary">Response within 4 hours</div>
                  </div>
                </div>
                <div className="group flex cursor-pointer items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tertiary/20 transition-all group-hover:bg-tertiary">
                    <Phone size={20} className="text-tertiary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">+1 (888) NOVA-TECH</div>
                    <div className="text-xs text-text-secondary">Mon - Fri, 9am - 6pm EST</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 border-t border-glass-border pt-4">
                <h5 className="text-xs font-semibold uppercase tracking-widest text-tertiary">
                  Global Hubs
                </h5>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { city: 'New York', loc: 'Innovation District, Manhattan' },
                    { city: 'London', loc: 'Tech City, Shoreditch' },
                    { city: 'Berlin', loc: 'Mitte, Digital Quarter' },
                    { city: 'Singapore', loc: 'Marina Bay Innovation Park' },
                  ].map(({ city, loc }) => (
                    <div key={city}>
                      <div className="text-sm font-semibold text-white">{city}</div>
                      <div className="text-xs text-text-secondary">{loc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
