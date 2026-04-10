import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ReportSection from "@/components/ReportSection";
import ChatBotSection from "@/components/ChatBotSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import RelationDna from "@/components/RelationDna";
// import Relation from "@/components/Relation";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <RelationDna/>
      {/* <Relation/> */}
      <HowItWorksSection />
      <ReportSection />
      <ChatBotSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
