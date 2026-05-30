import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import FeaturedRoutesSection from "@/components/sections/FeaturedRoutesSection";
import WhyJaghanaSection from "@/components/sections/WhyJaghanaSection";
import HeritageSection from "@/components/sections/HeritageSection";
import ExperiencesSection from "@/components/sections/ExperiencesSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PrivateTourSection from "@/components/sections/PrivateTourSection";
import PricingSection from "@/components/sections/PricingSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturedRoutesSection />
        <WhyJaghanaSection />
        <HeritageSection />
        <ExperiencesSection />
        <GallerySection />
        <TestimonialsSection />
        <PrivateTourSection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}