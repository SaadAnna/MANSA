import Header from "@/components/Header";
import DashboardCard from "@/components/DashboardCard";

import Hero from "@/sections/Hero";
import Companies from "@/sections/Companies";
import Features from "@/sections/Features";
import Stats from "@/sections/Stats";
import Services from "@/sections/Services";
import HowItWorks from "@/sections/HowItWorks";
import Testimonials from "@/sections/Testimonials";
import Pricing from "@/sections/Pricing";
import FAQ from "@/sections/FAQ";
import CTA from "@/sections/CTA";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <main>
      <Header />

      <Hero />

      <DashboardCard />

      <Companies />

      <Features />

      <Stats />

      <Services />

      <HowItWorks />

      <Testimonials />

      <Pricing />

      <FAQ />

      <CTA />

      <Footer />
    </main>
  );
}