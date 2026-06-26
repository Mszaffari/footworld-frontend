import AppNavbar from "@/components/navigation/AppNavbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Statistics from "@/components/landing/Statistics";
import HowItWorks from "@/components/landing/HowItWorks";

function HomePage() {
  return (
    <>
      <AppNavbar />
      <Hero />
      <Features />
      <Statistics />
      <HowItWorks />
    </>
  );
}

export default HomePage;