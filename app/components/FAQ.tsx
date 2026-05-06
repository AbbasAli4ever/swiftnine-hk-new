"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "\u201cIs this legal? It sounds too good to be true.\u201d",
    answer:
      "100% legal. Hong Kong is one of the world\u2019s most regulated and transparent jurisdictions. This isn\u2019t an offshore hack \u2014 it\u2019s a legitimate corporate structure used by thousands of international businesses. We comply with all HK regulations, international reporting requirements, and local laws in your home country.",
  },
  {
    question: "How does it work?",
    answer:
      "We handle everything end-to-end. You provide the business details, we set up the HK company, connect you with our insider PSP network, get you a verified HK Business PayPal, and set up multi-currency banking. Total timeline: 7 days.",
  },
  {
    question: "\u201cI\u2019m based in [EU/US/UK]. Can I still do this?\u201d",
    answer:
      "Yes. Your HK company is a separate legal entity. You can be based anywhere in the world and own a Hong Kong limited company. Thousands of our merchants operate exactly this way, from every corner of the globe.",
  },
  {
    question: "\u201cWhat if I\u2019m already processing fine on Stripe?\u201d",
    answer:
      "Then you\u2019re exactly who this is for. You\u2019re still exposed. The merchants who get frozen weren\u2019t \u201cbad\u201d merchants \u2014 they were scaling merchants who hit Stripe\u2019s invisible tripwires. Protect yourself before the ban email arrives, not after.",
  },
  {
    question: "\u201cHow much does this cost?\u201d",
    answer:
      "Book a free consultation and we\u2019ll walk you through pricing based on your specific situation and volume. What we can tell you: the average merchant recoups the cost in 30 days from tax savings alone \u2014 before even accounting for payment stability.",
  },
  {
    question: "\u201cWhat about ongoing support?\u201d",
    answer:
      "You get a dedicated account manager. Not a chatbot. Not a support ticket system. A real human who knows your account and picks up the phone. Annual filing, compliance updates, and expansion support are all included.",
  },
];

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-0">
      <button
        className="w-full flex items-start justify-between gap-4 py-6 text-left group"
        onClick={() => setOpen(!open)}
      >
        <span
          className="text-white font-normal text-[18px] leading-snug group-hover:text-[#C4C7D9] transition-colors"
          style={{
            fontFamily: open ? "'Prosto One', cursive" : "Inter, sans-serif",
            fontWeight: open ? 400 : 500,
          }}
        >
          {question}
        </span>
        <ChevronDown
          size={20}
          className={`text-white/60 shrink-0 mt-1 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div className="pb-6 pr-8">
          <p
            className="text-white font-medium text-[14px] leading-relaxed"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="blog" className="w-full py-20 px-6">
      <div className="max-w-[1140px] mx-auto">
        <p
          className="text-white text-[12px] font-normal mb-4 uppercase tracking-wider"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Straight Answers
        </p>
        <h2
          className="font-normal leading-snug mb-12"
          style={{
            fontFamily: "'Prosto One', cursive",
            fontSize: "clamp(22px, 3vw, 32px)",
            color: "#C4C7D9",
          }}
        >
          Questions You&apos;re Probably Asking Right Now
        </h2>

        <div className="rounded-2xl border border-white/10 bg-white/5 px-8">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
