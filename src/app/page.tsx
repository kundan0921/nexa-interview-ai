import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import Companies from "@/components/landing/Companies";
import Features from "@/components/landing/Features";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Companies />
      <Features />
    </>
  );
}