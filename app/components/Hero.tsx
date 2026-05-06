"use client";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ minHeight: "656px" }}
    >
      {/* Background glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {/* Large central glow */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 rounded-full opacity-60"
          style={{
            width: "1324px",
            height: "33px",
            background: "#E0D5F6",
            filter: "blur(230px)",
          }}
        />
        {/* Top-right ellipse */}
        <div
          className="absolute top-0 right-[10%] rounded-full opacity-30"
          style={{
            width: "175px",
            height: "180px",
            background: "#987FE4",
            filter: "blur(319px)",
          }}
        />
        {/* Top-center ellipse */}
        <div
          className="absolute top-[-20px] left-[35%] rounded-full"
          style={{
            width: "133px",
            height: "137px",
            background: "#E0D5F6",
            filter: "blur(319px)",
          }}
        />
        {/* Scattered small ellipse */}
        <div
          className="absolute top-[20%] left-[65%] rounded-full opacity-40"
          style={{
            width: "133px",
            height: "137px",
            background: "#987FE4",
            filter: "blur(319px)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1140px] mx-auto px-6 pt-20 pb-16 text-center">
        <h1
          className="text-white font-normal leading-tight mb-6"
          style={{
            fontFamily: "'Prosto One', cursive",
            fontSize: "clamp(32px, 5vw, 48px)",
          }}
        >
          Your Stripe Account
          <br />
          Will Get Shut Down.
          <br />
          <span className="text-white/90">
            It&apos;s Not a Question of If.
            <br />
            It&apos;s a Question of When.
          </span>
        </h1>

        <p
          className="text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "16.2px",
            fontWeight: 400,
          }}
        >
          2,500+ merchants already switched to our insider-backed Hong Kong
          payment setup — and now process millions every month without a single
          frozen fund, random ban, or sleepless night.
        </p>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 bg-white text-[#12141d] font-semibold px-8 py-4 rounded-lg hover:bg-white/90 transition-colors duration-200 text-[14.4px]"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          CLAIM YOUR SPOT NOW →
        </a>
      </div>
    </section>
  );
}
