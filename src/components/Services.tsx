"use client";

import { Users, Briefcase, Star, Clock, BookOpen, Shield } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const services = [
  {
    icon: Users,
    title: "Permanent Recruitment",
    desc: "We source, screen, and present the best permanent candidates aligned with your company culture, values, and long-term strategic goals.",
  },
  {
    icon: Briefcase,
    title: "Contract & Temporary",
    desc: "Flexible workforce solutions for project-based needs. We manage compliance, payroll, and onboarding so you can focus on delivery.",
  },
  {
    icon: Star,
    title: "Executive Search",
    desc: "Discreet, targeted search for senior leadership and C-suite roles. Our consultative approach ensures exceptional leadership hires.",
  },
  {
    icon: Clock,
    title: "Rapid Response Hiring",
    desc: "Urgent hiring needs? Our rapid-response team fills critical roles within days, not weeks, without compromising on quality.",
  },
  {
    icon: BookOpen,
    title: "Training & Certifications",
    desc: "Through our TAFE and RTO partnerships, we coordinate White Cards, High Risk Work Licences, trade certificates, and site safety training.",
  },
  {
    icon: Shield,
    title: "Compliance & Onboarding",
    desc: "Every placement is fully compliant — certifications verified, references checked, and onboarding handled before day one on site.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <AnimateOnScroll className="text-center mb-14">
          <p className="section-label justify-center">Our Services</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.8rem] text-navy mt-3">
            Recruitment Solutions Built for Results
          </h2>
          <p className="text-gray-500 text-lg mt-3 max-w-xl mx-auto">
            From executive search to high-volume trades staffing, our specialist
            consultants tailor every engagement to your unique needs.
          </p>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <AnimateOnScroll key={s.title} delay={i * 0.07}>
              <div className="group bg-white rounded-xl border border-gray-200 p-7 transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(11,29,51,0.08)] hover:border-transparent relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-green scale-x-0 origin-left transition-transform duration-400 group-hover:scale-x-100" />
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy to-navy-light flex items-center justify-center mb-5">
                  <s.icon className="w-5 h-5 text-green-light" strokeWidth={2} />
                </div>
                <h3 className="font-display text-lg text-navy mb-2">{s.title}</h3>
                <p className="text-gray-500 text-[0.92rem] leading-relaxed">{s.desc}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Training partners strip */}
        <AnimateOnScroll delay={0.2}>
          <div className="mt-14 bg-cream rounded-xl p-8 text-center">
            <p className="text-sm font-semibold text-navy tracking-wide uppercase mb-4">
              Our Training Partners
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
              {["RMIT TAFE", "Chisholm", "Melbourne Poly", "Box Hill Inst.", "Swinburne", "Gordon TAFE"].map((p) => (
                <span key={p} className="px-4 py-2 bg-white rounded-lg border border-gray-200 font-medium">
                  {p}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-5">
              {["SafeWork VIC", "RTO Accredited", "ASQA Compliant", "CITB Approved", "VBA Registered"].map((badge) => (
                <span key={badge} className="px-3 py-1 bg-navy text-green-light text-xs font-semibold rounded-full">
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
