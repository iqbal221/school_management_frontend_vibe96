"use client"

import Navbar from "@/components/landing/Navbar";
import FeaturesSection from "@/components/landing/FeaturesSection";
import Footer from "@/components/landing/Footer";
import HeroSection from "@/components/landing/HeroSection";
import BenefitsSection from "@/components/landing/BenefitsSection";
import ScreenshotsSection from "@/components/landing/ScreenshotsSection";


const HomePage = () => {
  return (
    <main className="bg-white">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <ScreenshotsSection />
      <BenefitsSection/>
      <Footer />
    </main>
  )

};

export default HomePage;
