"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import LogoGrid from "./LogoGrid";

const serviceLinks = [
  { href: "#how", label: "Workforce Placement" },
  { href: "#services", label: "Training & Certs" },
  { href: "#industries", label: "Industries" },
  { href: "#pricing", label: "Pricing" },
];

const companyLinks = [
  { href: "#about", label: "About Clingstone" },
  { href: "#about", label: "Why Clingstone" },
  { href: "#services", label: "Our Partners" },
  { href: "#", label: "Compliance" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white/55 pt-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-3 mb-4">
            <LogoGrid size={8} gap={2} animated={false} />
            <div>
              <div className="text-base font-medium text-white tracking-wide">clingstone</div>
              <div className="text-[0.6rem] font-normal text-green-light tracking-[4px] uppercase mt-0.5">recruitment agency</div>
            </div>
          </a>
            <p className="text-sm leading-relaxed max-w-[280px]">
              Melbourne&apos;s trades workforce engine. We find, train, and certify
              the workers your business needs.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-body font-semibold text-xs tracking-[0.08em] uppercase mb-5">
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-green-light transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-body font-semibold text-xs tracking-[0.08em] uppercase mb-5">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-green-light transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-body font-semibold text-xs tracking-[0.08em] uppercase mb-5">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm">
                <Mail className="w-4 h-4 text-green mt-0.5 flex-shrink-0" strokeWidth={2} />
                <a
                  href="mailto:info@clingstonerecruitment.com.au"
                  className="hover:text-green-light transition-colors"
                >
                  info@clingstonerecruitment.com.au
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <Phone className="w-4 h-4 text-green mt-0.5 flex-shrink-0" strokeWidth={2} />
                <a
                  href="tel:1300000000"
                  className="hover:text-green-light transition-colors"
                >
                  1300 XXX XXX
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-4 h-4 text-green mt-0.5 flex-shrink-0" strokeWidth={2} />
                <span>Melbourne, VIC</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 text-xs">
          <span>
            &copy; {new Date().getFullYear()} Clingstone Recruitment Pty Ltd. ABN XX XXX XXX XXX.
            Melbourne, Victoria, Australia.
          </span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-green-light transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-green-light transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-green-light transition-colors">
              Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
