import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import MetricsBand from "@/components/sections/MetricsBand";
import LogoCloud from "@/components/sections/LogoCloud";
import ServicesGrid from "@/components/sections/ServicesGrid";
import SpecialtiesGrid from "@/components/sections/SpecialtiesGrid";
import CareerAdvisoryPreview from "@/components/sections/CareerAdvisoryPreview";
import CandidateStories from "@/components/sections/CandidateStories";
import ClientTestimonials from "@/components/sections/ClientTestimonials";
import CaseStudySpotlight from "@/components/sections/CaseStudySpotlight";
import AboutAndMap from "@/components/sections/AboutAndMap";
import FinalCTA from "@/components/sections/FinalCTA";
import EVerifyBadge from "@/components/ui/EVerifyBadge";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-background"
    >
      <Header />
      <main>
        <Hero />
        <MetricsBand />
        <LogoCloud />
        <ServicesGrid />
        <SpecialtiesGrid />
        <CareerAdvisoryPreview />
        <CandidateStories />
        <ClientTestimonials />
        <CaseStudySpotlight />
        <AboutAndMap />
        <FinalCTA />
      </main>
      <Footer />
      <EVerifyBadge />
    </motion.div>
  );
}
