"use client";

import AnimateOnScroll from "./AnimateOnScroll";

const industries = [
  {
    emoji: "🏗️",
    title: "Construction",
    desc: "Residential, commercial, and high-rise. Labourers, formworkers, concreters, and site supervisors.",
  },
  {
    emoji: "⚡",
    title: "Electrical",
    desc: "Licensed electricians, apprentices, and electrical contractors for all project scales.",
  },
  {
    emoji: "🔧",
    title: "Plumbing",
    desc: "VBA-licensed plumbers for commercial fitouts, residential builds, and civil drainage.",
  },
  {
    emoji: "🪵",
    title: "Carpentry",
    desc: "Frame and truss, fit-out carpenters, cabinet makers, and formwork specialists.",
  },
  {
    emoji: "🛣️",
    title: "Civil & Infrastructure",
    desc: "Road crews, bridge workers, utilities, and civil plant operators across Victoria and beyond.",
  },
  {
    emoji: "🏠",
    title: "Fit-Out & Renovation",
    desc: "Painters, tilers, plasterers, and general trades for commercial and residential fit-outs.",
  },
];

export default function Industries() {
  return (
    <section id="industries" className="py-20 md:py-28 bg-navy relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(58,155,104,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-10">
        <AnimateOnScroll className="text-center mb-14">
          <p className="section-label justify-center">Industries Served</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.8rem] text-white mt-3">
            Built for Trades
          </h2>
          <p className="text-white/50 text-lg mt-3 max-w-xl mx-auto">
            From residential builds to major civil infrastructure — if your site
            needs skilled hands, Clingstone finds them.
          </p>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind, i) => (
            <AnimateOnScroll key={ind.title} delay={i * 0.07}>
              <div className="group bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-xl p-7 transition-all duration-400 hover:bg-white/[0.08] hover:-translate-y-1">
                <span className="text-3xl mb-4 block">{ind.emoji}</span>
                <h3 className="font-display text-lg text-white mb-2">{ind.title}</h3>
                <p className="text-white/50 text-[0.92rem] leading-relaxed">{ind.desc}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
