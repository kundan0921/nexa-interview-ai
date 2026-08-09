import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import Companies from "@/components/landing/Companies";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import Stats from "@/components/landing/Stats";
import Testimonials from "@/components/landing/Testimonials";
import Pricing from "@/components/landing/Pricing";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Companies />
        <Features />
        <HowItWorks />
        <Stats />
        <Testimonials />
        <Pricing />
      </main>
    </>
  );
}