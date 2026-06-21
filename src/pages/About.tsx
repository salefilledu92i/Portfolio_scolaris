import { Link } from 'react-router-dom';
import { Grid3x3, Zap, Sparkles, ArrowRight } from 'lucide-react';
import Footer from '../components/Footer';

const team = [
  {
    name: 'Alexandre Martin',
    role: 'Founder & CTO',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL58Jf-HKXHfdbfT7NOaiGv65MvWYljp6a_aWNO1p8M6N2EyZ5yy_rfB3bC3XFhntm9cSAHl4JAr9nw4USRrDH0I4yLq3VrFH_Jfd5ziS9f17OS1fhq9mt-56Irw68XStSzN4mVr-2HC0dNRqL0fLS1plAMF2N_BDVLZpHykr0TQVC-4OOaLev-FuJqQUOXDTi0mL9b1PgXrjXaZAFxTvaC3jl9FXPVWDhR79UZ_wVFPP5L3jfkVRDw9Rb3NwFQuFm_UiS5Oz3gHs',
    icon: '⌨',
  },
  {
    name: 'Sarah Bensalem',
    role: 'Design Director',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDL_-xp5ac_RV-FyAvcxQnS1ZR3u-vlWvxo_ndoCDSvqtz5YSQo4VTF_yoypwq0ZgGZCtK-dXaSKn79Fe7s6SDgKV9yWP8YlIPnp5JUczIHX7Kx3gMtlqD9aODwnFUhX-dZFFwuke-6ZAmo5jegcJCH-WKDLaP7JaOjWsSh8mBH8P12PXFNUy42e59GFw5PlWwY6IiissKo2z9U_5MD2gXcViQSrl3AFYXpg2VYaYbVbuPQRq9lXdoT28JgQTxylFNxLkhCQsH6tKE',
    icon: '🎨',
  },
  {
    name: 'Lucas Bernard',
    role: 'Lead Engineer',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3E-MIYfvfWPbGO6Tg2s55r3qbo-VwteQqaauXpZ9thKmusaU-LZUsVJnqSVQp8TVKhv6g1b4HSrhTKc2M0F3YTh7RfHMVXqf60FNZeiCg_mCYd_kFh8w6FXz3V3fEO2GmKINPMijAhWaVR6XJYV_QKFmwWeOT4dBElMNyhUrLo9E0QOI6ZJEIu5zPNh5GYQ7j7FIA2TvalbQvgjuwk6cw1aXI9znvP3_3haoJkjbIkk4rrGI1ievSuiNEmpAE9JBoJmN-YBguCNE',
    icon: '</> ',
  },
  {
    name: 'Camille Moreau',
    role: 'Product Strategy',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-9lCmfh3JVrc0hhgHtmJB_Zfa2eDNqk4YZ4iP1P7V9PTyCjrDJHfhnI9kll5EFku2lN4P2m1owxJ0u7_eI5Vr7SiAaTMJrSL7i2WtvL5mlNYPqoQ2wuB5r8PXJKqauZ6-1BLQ0j0GMiS2GamwoXCWLomGkRoZfzDfJ5VVTAJq82PB-lQ8eae_EYbLENEemDkbLjLH8_R8Jfr2_rj10je3oxTcMgecT4g0vjqN5SdtOXMCYWiB1TCu9EeHXnbfyRhWykiANgww',
    icon: '🚀',
  },
];

const timeline = [
  {
    year: '2018',
    title: 'Genesis',
    desc: 'Nova Digital founded by three engineers in a garage in Palo Alto.',
    color: 'bg-primary shadow-[0_0_20px_rgba(210,187,255,0.8)]',
    textColor: 'text-primary',
  },
  {
    year: '2020',
    title: 'Expansion',
    desc: 'Scaled to a team of 40 experts. Launched our proprietary UX framework.',
    color: 'bg-tertiary shadow-[0_0_20px_rgba(47,217,244,0.8)]',
    textColor: 'text-tertiary',
  },
  {
    year: '2023',
    title: 'The Orbit',
    desc: 'Partnered with Fortune 500 tech giants to redefine enterprise software.',
    color: 'bg-accent-pink shadow-[0_0_20px_rgba(236,72,153,0.8)]',
    textColor: 'text-accent-pink',
  },
];

const studioImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBL5jJM4q0id0T12slJ5pwzLfLZiZPevO7ag9tWVqvT2ubVu-GEoKIEM9eAKEg6EGW1slreL0hRc0wmuISzWgvRmxmmtd5QDADOoC96SU8IhEZkVAn0p4WK482C6UPFQjY5BFmj2zWsi3VLa7in727YQenQI4RKIMU6mU-zgHsnYCqq6tYj_QfJnOvqlEBm-dpVjPVbNE-VCR5RILxS2reYdlry0fmH616clmM7KUxo5mfjHY8QDQLDzNATHavFK2CkaKZMB1wwU6M',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCBueZzUW2KMf2l79WasByzOxCov93alNGOksghSTI5FaOe0XeDmIrYytyUq-l0eXOz3HqaZk3osmxsJcjVAPQfz2SvlhfxDORl2Ggme0hv0tar8aDbnlmnUcpZiM83ifIqyd8GbB0SA5wl-myAwn5St2jL7sw8T2pNpIAjCdkRZVBKsRLvfnQHlv4kmq-4gEAzWpA5UKFd37SdRhUp1EkDug6WfzLXMJe6yGyDmon9Uu-f-QNxf0SyuUK0kXgKoakGUvD4lKHsn3E',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBOcXQJSugppt1SKcsAyErupyx7nu3deu2JrKJubZ_mWth_FnWKwVHHsd-obu5F5ZtBJlFVwhqrEq6T_I-82B1xQ9iYFgjK8x9Z2f9MNj563eSO_cLzxERECz9GL-SOFr7cURTtIfoD_T5iq3_0nhgOBgys8gysum60jf3Tvlc04h_lJN-96-5SmnGQkSvFF-jTt8RPjh4n8Bn_Um1TigTfPatCOgnS1ujiz-E7p2bOMVK1wABH8BnGoHP2dlvcxVv1jfi4CJyC0vs',
];

export default function About() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="aurora-blob bg-primary-container opacity-15" style={{ width: 500, height: 500, top: '-100px', left: '-100px' }} />
        <div className="aurora-blob bg-tertiary opacity-15" style={{ width: 600, height: 600, bottom: '-200px', right: '-100px' }} />
      </div>

      <main className="relative z-10 mx-auto max-w-7xl px-8 pt-40 pb-20 md:px-16">

        {/* Hero */}
        <section className="mb-40 text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass-bg px-4 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Our DNA</span>
          </div>
          <h1 className="font-sora mb-6 text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
            Beyond the{' '}
            <span className="text-gradient">Binary</span>
          </h1>
          <p className="mx-auto mb-12 max-w-3xl text-lg leading-relaxed text-text-secondary">
            We are a collective of visionaries, engineers, and designers obsessed with perfection.
            NOVA DIGITAL doesn't just build software; we architect the digital future.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/start" className="rounded-full bg-gradient-to-r from-primary-container to-secondary-container px-8 py-4 text-base font-bold text-white transition-all hover:scale-105">
              Join the Collective
            </Link>
            <Link to="/projects" className="rounded-full border border-glass-border px-8 py-4 text-base font-bold text-white transition-all hover:bg-glass-bg">
              Explore our works
            </Link>
          </div>
        </section>

        {/* Philosophy */}
        <section className="mb-40">
          <h2 className="font-sora mb-16 text-center text-4xl font-semibold text-white md:text-5xl">
            Our Philosophy
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="glass-card group relative overflow-hidden rounded-[48px] p-12 md:col-span-8">
              <div className="relative z-10">
                <Grid3x3 size={44} className="mb-6 text-primary" />
                <h3 className="font-sora mb-4 text-3xl font-semibold text-white">
                  The Architect's Precision
                </h3>
                <p className="max-w-xl leading-relaxed text-text-secondary">
                  We believe that every pixel has a purpose. Our design methodology combines
                  mathematical rigor with artistic intuition, ensuring that every interface is as
                  functional as it is beautiful.
                </p>
              </div>
              <div className="absolute right-8 top-8 opacity-10 transition-opacity group-hover:opacity-20">
                <Grid3x3 size={120} className="text-white" />
              </div>
            </div>

            <div className="glass-card flex flex-col justify-between rounded-[48px] p-8 md:col-span-4">
              <div>
                <Zap size={36} className="mb-6 text-tertiary" />
                <h3 className="font-sora mb-4 text-2xl font-semibold text-white">Hyper-Speed</h3>
              </div>
              <p className="text-sm leading-relaxed text-text-secondary">
                Performance isn't an afterthought. It's built into the foundation of everything we ship.
              </p>
            </div>

            <div className="glass-card flex flex-col justify-between rounded-[48px] p-8 md:col-span-4">
              <div>
                <Sparkles size={36} className="mb-6 text-accent-pink" />
                <h3 className="font-sora mb-4 text-2xl font-semibold text-white">AI First</h3>
              </div>
              <p className="text-sm leading-relaxed text-text-secondary">
                Leveraging machine learning to create adaptive user experiences that evolve with your audience.
              </p>
            </div>

            <div className="glass-card overflow-hidden rounded-[48px] p-12 md:col-span-8">
              <div className="flex flex-col items-center gap-8 md:flex-row">
                <div className="flex-1">
                  <h3 className="font-sora mb-4 text-2xl font-semibold text-white">
                    Radical Transparency
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    No black boxes. Our clients are integrated into our Slack channels and design
                    sprints from day one.
                  </p>
                </div>
                <div className="w-full overflow-hidden rounded-3xl md:w-1/3">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQwZFr0IJnr0-yGt6swZCd8dYb6cYSIhmLph4UMCGccNLjB53KQlpOVBRPVUdPeDELqrgqHV9uMYMUbxPS2rKWyC5pMzuZCJKGdFHRS6DZZ5lu9A0Q3eF96yELHBIBvDmJbnlszjdgMX-u2cvVX_D4PZYQzVN5dUqVkHIUuoEFc2vtyJ3p9O28zoEMiZe7ZFmAh-2cn8fUQtrFOH2UwukhL8lVGPQ8EaYdh7Ie7ssjSc4AnhTsUypdht4go6WCpiX_q9XmJvfdhKks"
                    alt="Studio"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Studio */}
        <section className="mb-40">
          <div className="mb-16 flex items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-sora mb-6 text-4xl font-semibold text-white md:text-5xl">
                The Studio
              </h2>
              <p className="text-lg leading-relaxed text-text-secondary">
                Located in the heart of Silicon Forest, our studio is a laboratory for
                experimentation. A sanctuary where crystal-glass walls meet high-density computing
                power.
              </p>
            </div>
            <button className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border border-glass-border text-white transition-colors hover:bg-glass-bg">
              <ArrowRight size={22} />
            </button>
          </div>

          <div className="grid h-[600px] grid-cols-1 gap-6 md:grid-cols-3">
            {studioImages.map((img, i) => (
              <div
                key={i}
                className={`glass-card group overflow-hidden rounded-[48px] ${
                  i === 1 ? 'mt-12' : i === 2 ? 'mb-12' : ''
                }`}
              >
                <img
                  src={img}
                  alt={`Studio ${i + 1}`}
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-40">
          <h2 className="font-sora mb-16 text-center text-4xl font-semibold text-white md:text-5xl">
            Our Journey
          </h2>
          <div className="relative mx-auto max-w-4xl py-20">
            <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-glass-border" />
            <div className="space-y-32">
              {timeline.map(({ year, title, desc, color, textColor }, i) => (
                <div key={year} className="group relative flex items-center">
                  {i % 2 === 0 ? (
                    <>
                      <div className="flex-1 pr-12 text-right">
                        <span className={`font-sora mb-2 block text-4xl font-bold opacity-50 ${textColor}`}>
                          {year}
                        </span>
                        <h4 className="font-sora mb-2 text-2xl font-bold text-white">{title}</h4>
                        <p className="text-sm text-text-secondary">{desc}</p>
                      </div>
                      <div
                        className={`absolute left-1/2 z-10 h-4 w-4 -translate-x-1/2 rounded-full transition-transform group-hover:scale-150 ${color}`}
                      />
                      <div className="flex-1 pl-12" />
                    </>
                  ) : (
                    <>
                      <div className="flex-1 pr-12" />
                      <div
                        className={`absolute left-1/2 z-10 h-4 w-4 -translate-x-1/2 rounded-full transition-transform group-hover:scale-150 ${color}`}
                      />
                      <div className="flex-1 pl-12">
                        <span className={`font-sora mb-2 block text-4xl font-bold opacity-50 ${textColor}`}>
                          {year}
                        </span>
                        <h4 className="font-sora mb-2 text-2xl font-bold text-white">{title}</h4>
                        <p className="text-sm text-text-secondary">{desc}</p>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="mb-40">
          <div className="mb-16 flex items-center justify-between">
            <div>
              <h2 className="font-sora mb-4 text-4xl font-semibold text-white md:text-5xl">
                The Collective
              </h2>
              <p className="text-text-secondary">The brilliant minds behind every masterpiece.</p>
            </div>
            <Link
              to="/start"
              className="rounded-full border border-glass-border bg-glass-bg px-6 py-2 text-sm font-medium text-white transition-colors hover:text-primary"
            >
              View Careers
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map(({ name, role, img }) => (
              <div
                key={name}
                className="glass-card group rounded-[40px] p-6 text-center transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative mb-6 aspect-square w-full overflow-hidden rounded-[32px]">
                  <img
                    src={img}
                    alt={name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-background/80 to-transparent pb-6 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="flex gap-4">
                      <span className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-xs text-white backdrop-blur-md hover:bg-primary">
                        ⌨
                      </span>
                      <span className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-xs text-white backdrop-blur-md hover:bg-primary">
                        ↗
                      </span>
                    </div>
                  </div>
                </div>
                <h4 className="font-sora mb-1 text-xl font-bold text-white">{name}</h4>
                <p className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
                  {role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="glass-card relative overflow-hidden rounded-[64px] p-16 text-center md:p-24">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-tertiary/10" />
          <div className="relative z-10">
            <h2 className="font-sora mb-8 text-4xl font-bold text-white md:text-6xl">
              Ready to write your next chapter?
            </h2>
            <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-text-secondary">
              Let's collaborate on something extraordinary. Our team is ready to take your vision
              and turn it into a digital reality.
            </p>
            <Link
              to="/start"
              className="rounded-full bg-white px-12 py-5 text-xl font-bold text-background transition-all hover:scale-105 hover:bg-primary hover:text-white"
            >
              Initiate Sequence
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
