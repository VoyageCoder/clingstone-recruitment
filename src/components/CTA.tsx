"use client";

import AnimateOnScroll from "./AnimateOnScroll";

export default function CTA() {
  return (
    <section className="py-20 md:py-28 bg-cream">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <AnimateOnScroll>
          <div className="relative bg-gradient-to-br from-navy via-navy-light to-navy-mid rounded-2xl px-8 py-16 sm:px-14 sm:py-20 text-center overflow-hidden">
            {/* Glow */}
            <div className="absolute -top-1/2 -right-[20%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(58,155,104,0.1),transparent_70%)] pointer-events-none" />

            <h2 className="relative z-10 font-display text-3xl sm:text-4xl lg:text-[2.8rem] text-white mb-4">
              Ready to Fill Your Roster?
            </h2>
            <p className="relative z-10 text-white/55 text-lg max-w-lg mx-auto mb-8">
              Tell us what your business needs. We&apos;ll get to work immediately.
            </p>
            <div className="relative z-10 flex flex-wrap justify-center gap-4">
              <a href="#how" className="btn btn-primary btn-arrow">
                Contact Us Today
              </a>
              <a
                href="mailto:info@clingstonerecruitment.com.au"
                className="btn btn-white btn-arrow"
              >
                info@clingstonerecruitment.com.au
              </a>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
