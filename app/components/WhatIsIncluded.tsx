"use client";

import { Check } from "lucide-react";

const included = [
  "Full Hong Kong Limited Company formation \u2014 registered address, company secretary, government registration, certificate of incorporation",
  "Insider-backed PSP account setup \u2014 connected to processors who specialize in high-volume eCommerce (no algorithmic ban risk)",
  "Verified Hong Kong Business PayPal \u2014 the most stable PayPal tier on the planet, period",
  "Multi-currency HK business bank account \u2014 receive funds globally with institutional-grade banking",
  "Full compliance documentation and annual filing management \u2014 everything stays clean, always",
  "Dedicated account manager \u2014 not a chatbot, not a ticket system, a real human who picks up the phone",
  "7-day delivery \u2014 from zero to fully operational in one week flat",
];

export default function WhatIsIncluded() {
  return (
    <section id="pages" className="w-full py-20 px-6">
      <div className="max-w-[1140px] mx-auto">
        <p
          className="text-white text-[12px] font-normal mb-4 uppercase tracking-wider"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          What&apos;s Included
        </p>
        <h2
          className="font-normal leading-snug mb-12"
          style={{
            fontFamily: "'Prosto One', cursive",
            fontSize: "clamp(22px, 3vw, 32px)",
            color: "#C4C7D9",
          }}
        >
          Everything You Need to Become Untouchable
        </h2>

        {/* Included items */}
        <ul className="flex flex-col gap-5 mb-16">
          {included.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-4 text-white text-[18px] font-normal leading-relaxed"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <span className="shrink-0 mt-1 w-6 h-6 bg-[#00DB51]/20 rounded-full flex items-center justify-center">
                <Check size={14} className="text-[#00DB51]" />
              </span>
              {item}
            </li>
          ))}
        </ul>

        {/* Guarantee Box */}
        <div className="rounded-2xl border border-[#00DB51]/30 bg-[#00DB51]/5 p-10">
          <h3
            className="font-normal mb-4 leading-snug"
            style={{
              fontFamily: "'Prosto One', cursive",
              fontSize: "clamp(22px, 3vw, 32px)",
              color: "#00DB51",
            }}
          >
            The &ldquo;Sleep Like a Baby&rdquo; Guarantee
          </h3>
          <p
            className="text-white font-medium text-[12px] leading-relaxed max-w-2xl"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            If we can&apos;t get your HK entity and payment processing fully
            operational within 14 days, we&apos;ll refund every penny. No
            questions. No hassle. No small print.
          </p>
        </div>
      </div>
    </section>
  );
}
