"use client";

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative w-full py-28 px-6 overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute left-[-10%] top-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: "500px",
            height: "500px",
            background: "radial-gradient(circle, rgba(82,36,207,0.25) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute right-[-10%] top-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: "500px",
            height: "500px",
            background: "radial-gradient(circle, rgba(143,111,226,0.2) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1140px] mx-auto text-center">
        <p
          className="text-white text-[12px] font-normal mb-6 uppercase tracking-wider"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Your Move
        </p>

        <h2
          className="text-white font-normal leading-tight mb-8 max-w-4xl mx-auto"
          style={{
            fontFamily: "'Prosto One', cursive",
            fontSize: "clamp(28px, 4.5vw, 52px)",
          }}
        >
          Stop Gambling With Your Business.
          <br />
          Get The HK Shield.
        </h2>

        <p
          className="text-white/80 text-[20px] font-normal leading-relaxed mb-12 max-w-2xl mx-auto"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Join 2,500+ merchants who process millions through SwiftNine&apos;s
          bulletproof Hong Kong setup. 15 spots per month. Don&apos;t wait for the
          ban email.
        </p>

        <a
          href="#"
          className="inline-flex items-center gap-2 bg-white text-[#12141d] font-semibold px-10 py-5 rounded-xl text-[14.4px] hover:bg-white/90 transition-colors duration-200 mb-6"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          TALK TO A SPECIALIST NOW →
        </a>

        <p
          className="text-white/70 text-[14px] font-medium"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          ⚡ Free consultation &bull; Typically replies within 2 hours &bull; 7-day setup
        </p>
      </div>
    </section>
  );
}
