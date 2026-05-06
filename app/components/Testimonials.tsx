"use client";

const testimonials = [
  {
    initials: "DM",
    name: "Kristin Watson",
    role: "Supplements Brand, UK / Processing $350K+/mo",
    quote:
      "I was doing $280K/month when Stripe froze $93,000 of my funds with zero explanation. I was dead in the water. SwiftNine had me processing again within days. The HK setup is bulletproof.",
  },
  {
    initials: "RK",
    name: "Esther Howard",
    role: "Supplements Brand, UK / Processing $350K+/mo",
    quote:
      "We\u2019d been through 4 different processors in 18 months. Every single one eventually shut us down for \u2018high risk\u2019 \u2014 even though our chargeback rate was under 0.5%. SwiftNine changed everything. We\u2019ve been processing for 14 months now without a single issue.",
  },
  {
    initials: "AS",
    name: "Guy Hawkins",
    role: "eCommerce Portfolio, UAE / Processing $1.2M+/mo",
    quote:
      "The tax savings alone from the HK structure paid for the setup 10x over. But the real value is the stability. I used to check my Stripe dashboard every morning in a cold sweat. Now I don\u2019t think about payment processing at all.",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full py-20 px-6">
      <div className="max-w-[1140px] mx-auto">
        <p
          className="text-white text-[12px] font-normal mb-4 uppercase tracking-wider"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Don&apos;t Take Our Word For It
        </p>
        <h2
          className="font-normal leading-snug mb-12"
          style={{
            fontFamily: "'Prosto One', cursive",
            fontSize: "clamp(22px, 3vw, 32px)",
            color: "#C4C7D9",
          }}
        >
          What Happens When Merchants Switch to SwiftNine
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-7 hover:border-[#8F6FE2]/40 transition-all duration-300"
            >
              {/* Avatar */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-11 h-11 rounded-full bg-gradient-to-br from-[#5224CF] to-[#8F6FE2] flex items-center justify-center shrink-0"
                >
                  <span
                    className="text-white text-[14px] font-medium"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p
                    className="text-white text-[14px] font-medium leading-tight"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {t.name}
                  </p>
                </div>
              </div>

              {/* Quote */}
              <p
                className="text-white/80 text-[14px] font-normal leading-relaxed flex-1 mb-5"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Role */}
              <p
                className="text-white/60 text-[14px] font-medium border-t border-white/10 pt-4"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {t.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
