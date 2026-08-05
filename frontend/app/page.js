import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import { HowItWorks, CTASection } from "../components/HowItWorks";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <CTASection />
      <Footer />
    </main>
  );
}
