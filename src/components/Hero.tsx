"use client";

import { useCountUp } from "@/lib/hooks";

function StatItem({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { ref, count } = useCountUp(target);
  return (
    <div ref={ref} className="text-center sm:text-left">
      <p className="font-display text-3xl sm:text-4xl text-green-light">
        {count}
        {suffix}
      </p>
      <p className="text-white/50 text-sm font-medium mt-1">{label}</p>
    </div>
  );
}

export default function Hero() {
  return (
    <header className="relative min-h-screen flex items-center bg-gradient-to-br from-navy via-navy-light to-navy-mid overflow-hidden">
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Glow */}
      <div className="absolute -top-[20%] -right-[10%] w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(58,155,104,0.08)_0%,transparent_70%)] pointer-events-none" />
      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-navy/60 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-10 pt-28 pb-20 w-full">
        <p className="section-label animate-on-scroll visible mb-4 !text-green-light">
          Australia&apos;s Trusted Recruitment Partner
        </p>

        <h1 className="font-display text-white text-4xl sm:text-5xl lg:text-6xl xl:text-[4.2rem] leading-[1.1] max-w-3xl mb-6">
          We Find{" "}
          <em className="italic text-green-light">Your Next</em>{" "}
          Hire.
        </h1>

        <p className="text-white/60 text-base sm:text-lg max-w-xl leading-relaxed mb-10">
          Clingstone Recruitment connects Australian businesses with qualified,
          job-ready talent — fully screened, referenced, and ready on day one.
          You run the business. We&apos;ll handle the rest.
        </p>

        <div className="flex flex-wrap gap-4 mb-16">
          <a href="#how" className="btn btn-primary btn-arrow">
            Find Workers Now
          </a>
          <a href="#how" className="btn btn-white btn-arrow">
            See How It Works
          </a>
        </div>

        <div className="flex flex-wrap gap-8 sm:gap-12 pt-8 border-t border-white/10">
          <StatItem target={500} suffix="+" label="Workers Placed" />
          <StatItem target={150} suffix="+" label="Active Business Clients" />
          <StatItem target={12} suffix="" label="TAFE & RTO Partners" />
          <StatItem target={98} suffix="%" label="Client Satisfaction" />
        </div>
      </div>
    </header>
  );
}
