import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/button-link'

export const metadata: Metadata = {
  title: 'Social Impact – Music That Opens Doors',
  description:
    'BlackDot Social Impact uses music to improve the lives of the most vulnerable young creatives in Tanzania.',
}

const stats = [
  { value: '25+', label: 'artists engaged, directly and indirectly' },
  { value: '50%', label: 'of them women' },
  { value: '5', label: 'years of work' },
]

const support = [
  {
    title: 'Music Skills',
    body: 'Production, songwriting, singing, instruments, stage presence and music business.',
  },
  {
    title: 'Opportunities',
    body: 'Links to work, platforms and campaigns. Our artists have designed and run campaigns on gender-based violence, climate change and poverty.',
  },
  {
    title: 'Livelihoods',
    body: 'Direct support such as food, shelter and clothing.',
  },
]

const projects = [
  {
    theme: 'Music production skills',
    title: 'Production Academy',
    body: 'We trained six producers, who went on to produce for top musicians in the country.',
  },
  {
    theme: 'Sexual and reproductive health and rights',
    title: 'Young & Alive Summit',
    body: 'We engaged artists, including Yesse and the band Theater Feminist Art, for this youth forum led by Young and Alive Initiative.',
  },
]

// Hosted on Young and Alive Initiative's YouTube channel
const videos = [
  { id: 'BEMQSC0N1Xw', title: 'Young and Alive Summit 2023 Highlights' },
  { id: 'F8GEvlIkmEk', title: 'Young & Alive Summit 2024 Video Report' },
]

const musicVideos = [
  { id: 'sBKFEVuO8jg', title: 'Musa – Ammy Chiba & Zill Vega' },
  { id: '8n7ZgbOhfdY', title: 'Nipe Changu – Ammy Chiba, Miss Geez & Siana' },
  { id: '82fK1BZHcW0', title: 'Condom – Zill Vega' },
  { id: 'QtsSeSfaAvU', title: 'Sukari Guru – Ammy Chiba, Zill Vega, Miss Geezy & Mtafya' },
]

const goals = [
  'Recruit 10 more creatives',
  'Give them direct livelihood support',
  'Buy more equipment',
]

const involvement = [
  'Donate directly',
  'Co-write funding proposals with us for specific funders',
  'Help us reach international supporters and partners',
]

const eyebrow = 'text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4'
const card = 'glass rounded-2xl p-7 border border-white/8'
const container = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'

export default function ImpactPage() {
  return (
    <div className="min-h-screen bg-brand-black pt-24">
      {/* Hero */}
      <div className="relative">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none opacity-50" />
        <div className={`relative ${container} pt-12 pb-24`}>
          <p className={eyebrow}>BlackDot Social Impact</p>
          <h1 className="text-5xl sm:text-6xl font-black text-white mb-6 leading-tight max-w-3xl">
            Music that <span className="gradient-text">opens doors</span> for young creatives.
          </h1>
          <p className="text-lg text-white/60 leading-relaxed mb-8 max-w-2xl">
            We are a music studio and label in Dar es Salaam. Our social impact work uses music to
            improve the lives of the most vulnerable young creatives.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg" glow>
              Get Involved
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Who we support */}
      <div className="bg-brand-black-2 py-24">
        <div className={container}>
          <p className={eyebrow}>Who We Support</p>
          <h2 className="text-4xl font-black text-white mb-6">Talented young people facing hardship</h2>
          <p className="text-white/60 leading-relaxed mb-12 max-w-2xl">
            We work with young people living in hardship or vulnerable situations, including street
            children, young girls and people with disabilities.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="border-t-2 border-brand-purple pt-4">
                <p className="text-5xl font-black text-white">{s.value}</p>
                <p className="text-white/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How we support them */}
      <div className={`${container} py-24`}>
        <p className={eyebrow}>How We Support Them</p>
        <h2 className="text-4xl font-black text-white mb-12">Skills, opportunities and livelihoods</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {support.map((item) => (
            <div key={item.title} className={card}>
              <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="bg-brand-black-2 py-24">
        <div className={container}>
          <p className={eyebrow}>Our Work</p>
          <h2 className="text-4xl font-black text-white mb-12">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <div key={p.title} className={card}>
                <p className="text-xs font-semibold text-purple-400 mb-3">{p.theme}</p>
                <h3 className="text-lg font-bold text-white mb-3">{p.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Videos */}
      <div className={`${container} pt-24`}>
        <p className={eyebrow}>Watch</p>
        <h2 className="text-4xl font-black text-white mb-12">Young &amp; Alive Summit</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((v) => (
            <figure key={v.id}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                title={v.title}
                loading="lazy"
                allow="encrypted-media; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full aspect-video rounded-2xl border border-white/8"
              />
              <figcaption className="text-sm text-white/50 mt-3">
                {v.title}. Video: Young and Alive Initiative.
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Music videos */}
      <div className={`${container} pt-24`}>
        <p className={eyebrow}>Watch</p>
        <h2 className="text-4xl font-black text-white mb-12">Music from Young and Alive</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {musicVideos.map((v) => (
            <figure key={v.id}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                title={v.title}
                loading="lazy"
                allow="encrypted-media; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full aspect-video rounded-2xl border border-white/8"
              />
              <figcaption className="text-sm text-white/50 mt-3">
                {v.title}. Video: Young and Alive Initiative.
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Plans and involvement */}
      <div className={`${container} py-24 grid grid-cols-1 md:grid-cols-2 gap-12`}>
        <div>
          <h2 className="text-4xl font-black text-white mb-6">Help us grow</h2>
          <p className="text-white/60 leading-relaxed mb-4">
            We aim to secure unrestricted funding that is not tied to specific project deliverables.
            This would help us:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-white/70">
            {goals.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
        <div className={card}>
          <h3 className="text-xl font-bold text-white mb-4">How you can get involved</h3>
          <ul className="list-disc pl-5 space-y-2 text-white/70 mb-8">
            {involvement.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <ButtonLink href="/contact" glow>
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}
