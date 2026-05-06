"use client";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 py-4 px-8">
      <div className="max-w-[1440px] mx-auto flex items-center justify-center">
        <p
          className="text-white/70 text-[12px] font-normal text-center"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          &copy; 2026 SwiftNine Ltd. All rights reserved. Hong Kong &bull; Dubai &bull; Lahore
        </p>
      </div>
    </footer>
  );
}
