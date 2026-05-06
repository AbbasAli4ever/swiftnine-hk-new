import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Metrics from "./components/Metrics";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import WhatIsIncluded from "./components/WhatIsIncluded";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-[#12141d]">
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <Metrics />
      <Problem />
      <Solution />
      <WhatIsIncluded />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
