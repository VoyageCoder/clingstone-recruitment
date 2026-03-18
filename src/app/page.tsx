import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import Pricing from "@/components/Pricing";
import WhyUs from "@/components/WhyUs";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <HowItWorks />
      <Services />
      <Industries />
      <Pricing />
      <WhyUs />
      <CTA />
      <Footer />
    </main>
  );
}
