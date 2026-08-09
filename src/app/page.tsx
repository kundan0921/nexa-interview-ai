import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import Companies from "@/components/landing/Companies";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Companies />
        <Features />
        <HowItWorks />
      </main>
    </>
  );
}