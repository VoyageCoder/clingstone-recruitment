"use client";

import { Building2, MapPin, Package, ShieldCheck } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const reasons = [
  {
    icon: Building2,
    title: "B2B Only",
    desc: "We serve employers, not candidates. No job board noise — dedicated workforce solutions for your business.",
  },
  {
    icon: MapPin,
    title: "Melbourne Local",
    desc: "We know Victorian compliance, VBA requirements, and the local trades market inside-out.",
  },
  {
    icon: Package,
    title: "All-In-One Service",
    desc: "Find them. Train them. Certify them. One provider, one invoice, one point of contact.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance Guaranteed",
    desc: "Every placement is fully compliant — White Cards, HRW licences, and all Victorian certifications verified before day one.",
  },
];

export default function WhyUs() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        {/* Why section */}
        <AnimateOnScroll className="text-center mb-14">
          <p className="section-label justify-center">Why Clingstone</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.8rem] text-navy mt-3">
            Built for Businesses. Not Job Seekers.
          </h2>
          <p className="text-gray-500 text-lg mt-3 max-w-xl mx-auto">
            Every decision we make is through the lens of the business hiring —
            not the individual looking for work.
          </p>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {reasons.map((r, i) => (
            <AnimateOnScroll key={r.title} delay={i * 0.08}>
              <div className="bg-cream rounded-xl p-6 transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(11,29,51,0.06)]">
                <r.icon className="w-6 h-6 text-green mb-4" strokeWidth={1.8} />
                <h4 className="font-body font-bold text-navy text-[0.95rem] mb-2">{r.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Compliance badges */}
        <AnimateOnScroll>
          <div className="bg-navy rounded-2xl p-8 sm:p-10 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex flex-wrap gap-2 mb-5">
                {["VIC", "TRADES", "WORKFORCE"].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-white/10 text-green-light text-xs font-bold rounded-full tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="space-y-2 text-white/50 text-sm">
                <p>✓ SafeWork VIC Aligned</p>
                <p>✓ VBA Compliance Ready</p>
                <p>✓ ASQA Registered RTOs Only</p>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <span className="text-2xl">🇦🇺</span>
                <div>
                  <p className="text-white font-semibold text-sm">Proudly Melbourne-Based</p>
                  <p className="text-white/40 text-xs">Victoria&apos;s local trades workforce partner</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-display text-2xl text-white mb-4">
                Local Knowledge. Real Results.
              </h3>
              <p className="text-white/50 text-[0.92rem] leading-relaxed mb-4">
                Clingstone was built by people who know Melbourne&apos;s construction
                industry — not by recruiters who treat every city the same. We
                understand Victorian compliance, the pace of project timelines, and
                the real cost of a vacant site role.
              </p>
              <p className="text-white/50 text-[0.92rem] leading-relaxed">
                We started with a simple idea: businesses shouldn&apos;t have to manage
                five different suppliers just to get someone on site. So we built a
                single service covering sourcing, vetting, training, and
                certification — all under one roof.
              </p>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
