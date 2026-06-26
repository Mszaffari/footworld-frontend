import AppNavbar from "@/components/navigation/AppNavbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Statistics from "@/components/landing/Statistics";
import HowItWorks from "@/components/landing/HowItWorks";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

function HomePage() {
  return (
    <>
      <AppNavbar />
      <Hero />
      <Features />
      <Statistics />
      <HowItWorks />
      <CTA />
      <Footer />
    </>
  );
}

export default HomePage;