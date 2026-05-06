"use client";

const bulletPoints = [
  "You wake up to the \u201cYour account has been suspended\u201d email. No warning. No explanation. Just\u2026 done.",
  "Your $47,000 (or $147,000 or $347,000) in pending payouts? Held for 90-180 days. Good luck making payroll.",
  "You scramble to find a new processor \u2014 but now you\u2019re \u201cflagged.\u201d Every application gets denied. You\u2019re radioactive.",
  "Your ad spend keeps burning. Your customers keep ordering. But you can\u2019t collect a single dollar. Revenue goes to zero overnight.",
  "Your 7-figure business \u2014 the one you spent years building \u2014 is now completely at the mercy of a support ticket that nobody answers.",
];

const comparisonRows = [
  {
    feature: "Account Stability",
    swiftnine: "Rock-solid. 8+ years. Zero bans.",
    standard: "Random bans with zero warning",
  },
  {
    feature: "Fund Freezes",
    swiftnine: "Funds hit your account like clockwork",
    standard: "90-180 day holds, no recourse",
  },
  {
    feature: "Scaling Limits",
    swiftnine: "Built to process $1M+/month",
    standard: "Flagged the moment you grow",
  },
  {
    feature: "PayPal Access",
    swiftnine: "Verified HK Business PayPal \u2014 the most stable tier on the planet",
    standard: "Weak. Personal. Easily limited.",
  },
  {
    feature: "Tax Efficiency",
    swiftnine: "8.25% HK corporate rate \u2014 legally optimized",
    standard: "Full domestic tax exposure",
  },
];

export default function Problem() {
  return (
    <section id="about" className="w-full py-20 px-6">
      <div className="max-w-[1140px] mx-auto">
        {/* Section 1 - The Bomb */}
        <div className="mb-20">
          <p
            className="text-white text-[12px] font-normal mb-4 uppercase tracking-wider"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            The Ugly Truth Nobody Talks About
          </p>
          <h2
            className="text-white font-bold leading-tight mb-6"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "clamp(36px, 5.5vw, 66px)",
            }}
          >
            The Payment Processor
            <br />
            Ticking Time Bomb
          </h2>

          <p
            className="text-white/80 mb-8 max-w-3xl leading-relaxed"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "16px" }}
          >
            Right now \u2014 this very second \u2014 your payment processor is running your
            account through their risk algorithm. And here\u2019s what they\u2019re deciding:
          </p>

          {/* Quote Block */}
          <div className="bg-white/10 border border-white/20 rounded-xl p-6 mb-8 max-w-2xl">
            <p
              className="text-black bg-white rounded-lg p-4 text-[14px] font-medium italic leading-relaxed"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              &ldquo;Is this merchant worth the risk? Or should we freeze their
              funds and move on?&rdquo;
            </p>
          </div>

          <p
            className="text-white/80 mb-8 max-w-3xl leading-relaxed"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "16px" }}
          >
            It doesn\u2019t matter if you\u2019ve been a &ldquo;good&rdquo; merchant. It doesn\u2019t matter
            if your chargeback rate is 0.3%. It doesn\u2019t matter if you\u2019ve processed
            $2M through them without a single issue.
          </p>

          {/* Bullet list */}
          <ul className="flex flex-col gap-3 mb-8 max-w-3xl">
            {bulletPoints.map((point, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-white/90 text-[14px] leading-relaxed"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-[#8F6FE2]" />
                {point}
              </li>
            ))}
          </ul>

          <p
            className="text-white font-medium max-w-3xl leading-relaxed text-[16px]"
            style={{ fontFamily: "Nunito, sans-serif" }}
          >
            This isn\u2019t hypothetical. This is happening to 3-5 merchants in your
            niche right now, today. The only question is whether you\u2019ll be smart
            enough to protect yourself before it happens to you.
          </p>
        </div>

        {/* Section 2 - Why You're Exposed */}
        <div className="mb-16">
          <p
            className="text-white text-[12px] font-normal mb-4 uppercase tracking-wider"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Here&apos;s Why You&apos;re Exposed
          </p>
          <h2
            className="font-normal leading-snug mb-6"
            style={{
              fontFamily: "'Prosto One', cursive",
              fontSize: "clamp(22px, 3vw, 32px)",
              color: "#C4C7D9",
            }}
          >
            Stripe, Standard PayPal &amp; Western Processors Were Never Built
            for Scaling eCommerce
          </h2>

          <p
            className="text-white/80 mb-12 max-w-3xl leading-relaxed text-[16px]"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            They were built for SaaS companies charging $49/month with
            near-zero chargebacks. The moment you start scaling \u2014 running
            aggressive offers, doing high volume, selling in multiple markets
            \u2014 their risk models flag you.
          </p>

          {/* Comparison Table */}
          <div className="w-full overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10">
                  <th
                    className="px-6 py-4 text-white text-[24px] font-medium"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    Feature
                  </th>
                  <th
                    className="px-6 py-4 text-[24px] font-medium"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      color: "#00A63E",
                    }}
                  >
                    SwiftNine HK Setup
                  </th>
                  <th
                    className="px-6 py-4 text-[24px] font-medium"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      color: "#FF6067",
                    }}
                  >
                    Standard Processors
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-white/10 last:border-0 hover:bg-white/5 transition-colors"
                  >
                    <td
                      className="px-6 py-5 text-white text-[20px] font-normal"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {row.feature}
                    </td>
                    <td
                      className="px-6 py-5 text-white/90 text-[14px] font-normal leading-relaxed"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      <span className="flex items-start gap-2">
                        <span className="text-[#00A63E] mt-0.5 shrink-0 text-base">✓</span>
                        {row.swiftnine}
                      </span>
                    </td>
                    <td
                      className="px-6 py-5 text-[#D0D5DB] text-[14px] font-normal leading-relaxed"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      <span className="flex items-start gap-2">
                        <span className="text-[#FF6067] mt-0.5 shrink-0 text-base">✗</span>
                        {row.standard}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
