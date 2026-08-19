
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Features from "@/components/features";
import HowItWorks from "@/components/how-it-works";
import DemoSection from "@/components/demo-section";
import Benefits from "@/components/benefits";
import Testimonials from "@/components/testimonials";

import FAQ from "@/components/faq";
import CTABanner from "@/components/cta-banner";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
    <Navbar />
    <Hero/>
    <Features/>
    <HowItWorks/>
    <DemoSection/>
    <Benefits/>
    <Testimonials/>
    <FAQ/>
    <CTABanner/>
    <Footer/>
    </>
  );
}
