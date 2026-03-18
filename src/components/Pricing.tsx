"use client";

import AnimateOnScroll from "./AnimateOnScroll";

const plans = [
  {
    label: "Placement Fee",
    type: "Fixed",
    desc: "A one-time placement fee per worker successfully placed. Charged only when you confirm a start date — no success, no charge.",
    highlight: false,
  },
  {
    label: "Training & Certs",
    type: "Cost+",
    desc: "We secure bulk-negotiated TAFE rates and add a small service margin. You still pay less than going direct — and we do all the admin.",
    highlight: true,
  },
  {
    label: "Ongoing Support",
    type: "Flex",
    desc: "Need ongoing workforce management or bulk hiring across a project? Ask us about project-based partnership rates.",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-cream">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <AnimateOnScroll className="text-center mb-14">
          <p className="section-label justify-center">Transparent Fees</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.8rem] text-navy mt-3">
            How We Charge
          </h2>
          <p className="text-gray-500 text-lg mt-3 max-w-xl mx-auto">
            No hidden fees. No lock-in contracts. Clingstone charges businesses
            — never the workers.
          </p>
        </AnimateOnScroll>

        <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <AnimateOnScroll key={plan.label} delay={i * 0.1}>
              <div
                className={`rounded-xl p-7 border transition-all duration-400 hover:-translate-y-1 ${
                  plan.highlight
                    ? "bg-navy text-white border-navy shadow-[0_12px_40px_rgba(11,29,51,0.15)]"
                    : "bg-white border-gray-200"
                }`}
              >
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${
                    plan.highlight
                      ? "bg-green/20 text-green-light"
                      : "bg-cream text-green"
                  }`}
                >
                  {plan.type}
                </span>
                <h3
                  className={`font-display text-xl mb-3 ${
                    plan.highlight ? "text-white" : "text-navy"
                  }`}
                >
                  {plan.label}
                </h3>
                <p
                  className={`text-[0.92rem] leading-relaxed ${
                    plan.highlight ? "text-white/60" : "text-gray-500"
                  }`}
                >
                  {plan.desc}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll delay={0.3}>
          <div className="mt-10 max-w-3xl mx-auto bg-white rounded-xl border border-gray-200 p-6 flex gap-4 items-start">
            <span className="text-2xl flex-shrink-0 mt-0.5">💡</span>
            <p className="text-sm text-gray-500 leading-relaxed">
              <strong className="text-navy">How our training margin works:</strong>{" "}
              We negotiate with TAFEs and RTOs for discounted group rates. We pass
              on those savings and add a transparent coordination fee — disclosed
              upfront. You&apos;ll always know exactly what you&apos;re paying for, and
              it&apos;ll still beat going direct.
            </p>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
