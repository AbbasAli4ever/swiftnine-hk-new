"use client";

const phases = [
  {
    phase: "Phase 01",
    tag: "Foundation",
    title: "Hong Kong Company Formation",
    description:
      "We set up your fully compliant HK limited company \u2014 registered address, company secretary, government filings, the works. This isn\u2019t a shell. It\u2019s a legitimate, fully operational entity that payment processors respect.",
  },
  {
    phase: "Phase 02",
    tag: "The Weapon",
    title: "Insider-Backed PSP Integration",
    description:
      "This is where it gets good. Through our 8 years of relationships, we connect your HK entity directly with payment processors who actually want eCommerce merchants \u2014 and who will never randomly ban you.",
  },
  {
    phase: "Phase 03",
    tag: "The Fortress",
    title: "Verified HK Business PayPal",
    description:
      "Your HK entity unlocks access to the most stable PayPal tier in existence \u2014 Hong Kong Business PayPal. While everyone else gets limited, reviewed, and shut down, you\u2019re untouchable.",
  },
  {
    phase: "Phase 04",
    tag: "The Shield",
    title: "Banking & Compliance Layer",
    description:
      "Multi-currency HK business banking. Full compliance documentation. Annual filing management. Everything buttoned up so tight that when processors look at your account, all they see is a model merchant.",
  },
];

export default function Solution() {
  return (
    <section id="demos" className="w-full py-20 px-6">
      <div className="max-w-[1140px] mx-auto">
        <p
          className="text-white text-[12px] font-normal mb-4 uppercase tracking-wider"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          The Solution
        </p>
        <h2
          className="font-normal leading-snug mb-6"
          style={{
            fontFamily: "'Prosto One', cursive",
            fontSize: "clamp(22px, 3vw, 32px)",
            color: "#C4C7D9",
          }}
        >
          The &ldquo;HK Shield&rdquo; Protocol That 2,500+ Merchants Use to
          Process Millions \u2014 Untouchable
        </h2>

        <p
          className="text-white/80 mb-16 max-w-3xl leading-relaxed text-[16px]"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          After 8 years and $100M+ in processed volume, we\u2019ve engineered a
          system that makes your payment processing virtually bulletproof. We
          call it the HK Shield.
        </p>

        {/* Phases grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {phases.map((phase, index) => (
            <div
              key={index}
              className="relative rounded-2xl border border-white/10 bg-white/5 p-8 hover:border-[#8F6FE2]/50 transition-all duration-300"
            >
              {/* Phase badge */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="text-[14px] font-bold text-white"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {phase.phase}
                </span>
                <span className="bg-[#12141d] text-[#12141d] text-[12px] font-bold px-3 py-1 rounded-full border border-white/20">
                  <span className="text-white">{phase.tag}</span>
                </span>
              </div>

              <h3
                className="text-white font-normal mb-4 leading-tight"
                style={{
                  fontFamily: "'Prosto One', cursive",
                  fontSize: "23px",
                }}
              >
                {phase.title}
              </h3>

              <p
                className="text-white/70 text-[14px] leading-relaxed"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {phase.description}
              </p>

              {/* Phase number accent */}
              <div
                className="absolute top-6 right-6 text-6xl font-bold text-white/5 select-none pointer-events-none"
                aria-hidden="true"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {String(index + 1).padStart(2, "0")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
