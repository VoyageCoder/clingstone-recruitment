"use client";

import { useState } from "react";
import AnimateOnScroll from "./AnimateOnScroll";

const employerSteps = [
  {
    num: "01",
    title: "Tell Us What You Need",
    desc: "Submit your workforce requirements — role type, project timeline, certifications needed, and headcount. Takes less than 5 minutes.",
  },
  {
    num: "02",
    title: "We Source & Screen",
    desc: "Our team taps into Australia's talent network. We vet experience, check references, and confirm every certification before presenting anyone.",
  },
  {
    num: "03",
    title: "Your Worker Starts",
    desc: "We handle all compliance and onboarding. Your hire arrives certified, compliant, and ready on day one.",
  },
];

const seekerSteps = [
  {
    num: "01",
    title: "Register With Us",
    desc: "Create your profile in minutes. Upload your CV, certifications, and work preferences. We'll match you to the right opportunities.",
  },
  {
    num: "02",
    title: "Get Matched",
    desc: "Our consultants review your skills and experience, then connect you with employers looking for exactly what you offer.",
  },
  {
    num: "03",
    title: "Start Your New Role",
    desc: "Once matched, we support your onboarding and stay in touch to ensure you're settled and thriving in your new position.",
  },
];

const trades = [
  "General Labourer",
  "Carpenter",
  "Electrician",
  "Plumber",
  "Concretor",
  "Scaffolder",
  "Civil / Infrastructure",
  "Site Supervisor",
  "Multiple Roles",
  "Other",
];

export default function HowItWorks() {
  const [tab, setTab] = useState<"employers" | "seekers">("employers");
  const [submitted, setSubmitted] = useState(false);
  const steps = tab === "employers" ? employerSteps : seekerSteps;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="how" className="py-20 md:py-28 bg-cream">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <AnimateOnScroll className="text-center mb-12">
          <p className="section-label justify-center">Get Started</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.8rem] text-navy mt-3">
            How It Works
          </h2>
          <p className="text-gray-500 text-lg mt-3 max-w-xl mx-auto">
            Whether you&apos;re a business looking for workers, or looking for your
            next opportunity — Clingstone has a pathway for you.
          </p>
        </AnimateOnScroll>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-12">
          <button
            onClick={() => setTab("employers")}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              tab === "employers"
                ? "bg-navy text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:border-navy hover:text-navy"
            }`}
          >
            For Employers
          </button>
          <button
            onClick={() => setTab("seekers")}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              tab === "seekers"
                ? "bg-navy text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:border-navy hover:text-navy"
            }`}
          >
            For Job Seekers
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Steps */}
          <div className="space-y-8">
            {steps.map((step, i) => (
              <AnimateOnScroll key={step.num + tab} delay={i * 0.1}>
                <div className="flex gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-navy to-navy-light flex items-center justify-center">
                    <span className="font-display text-green-light text-lg">{step.num}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-navy mb-2">{step.title}</h3>
                    <p className="text-gray-500 text-[0.92rem] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Form */}
          <AnimateOnScroll delay={0.15}>
            <div className="bg-white rounded-xl border border-gray-200 p-7 sm:p-8 shadow-sm">
              <h3 className="font-display text-xl text-navy mb-1">
                {tab === "employers" ? "Submit a Workforce Request" : "Register Your Interest"}
              </h3>
              <p className="text-gray-400 text-sm mb-6">
                {tab === "employers"
                  ? "Tell us what your business needs. No commitment required."
                  : "Tell us about yourself and what you're looking for."}
              </p>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-display text-xl text-navy mb-2">Request Received!</h4>
                  <p className="text-gray-500 text-sm">We&apos;ll be in touch within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {tab === "employers" ? (
                    <>
                      <div>
                        <label>Company Name *</label>
                        <input type="text" required placeholder="Your company" />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label>Contact Name *</label>
                          <input type="text" required placeholder="Full name" />
                        </div>
                        <div>
                          <label>Phone *</label>
                          <input type="tel" required placeholder="04XX XXX XXX" />
                        </div>
                      </div>
                      <div>
                        <label>Email *</label>
                        <input type="email" required placeholder="you@company.com.au" />
                      </div>
                      <div>
                        <label>Trade / Role Required *</label>
                        <select required defaultValue="">
                          <option value="" disabled>Select a trade...</option>
                          {trades.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label>Number of Workers</label>
                          <input type="number" min="1" placeholder="e.g. 5" />
                        </div>
                        <div>
                          <label>Start Date (approx.)</label>
                          <input type="date" />
                        </div>
                      </div>
                      <div>
                        <label>Additional Details</label>
                        <textarea placeholder="Any other info about certifications, site location, duration..." rows={3} />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label>Full Name *</label>
                          <input type="text" required placeholder="Your name" />
                        </div>
                        <div>
                          <label>Phone *</label>
                          <input type="tel" required placeholder="04XX XXX XXX" />
                        </div>
                      </div>
                      <div>
                        <label>Email *</label>
                        <input type="email" required placeholder="you@email.com" />
                      </div>
                      <div>
                        <label>Trade / Skill Area *</label>
                        <select required defaultValue="">
                          <option value="" disabled>Select your trade...</option>
                          {trades.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label>Experience & Certifications</label>
                        <textarea placeholder="Tell us about your experience, tickets, and what you're looking for..." rows={4} />
                      </div>
                    </>
                  )}

                  <button type="submit" className="btn btn-primary btn-arrow w-full justify-center !py-3.5 mt-2">
                    {tab === "employers" ? "Submit Workforce Request" : "Register Now"}
                  </button>
                </form>
              )}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
