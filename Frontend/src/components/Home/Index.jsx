import { useContext } from "react";
import { EventContext } from "../../contexts/EventContext";

import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";
import FeaturedEventsSection from "./FeaturedEventsSection";
import CTASection from "./CTASection";
import Footer from "../../components/Footer";

const Index = () => {
  const { events, loading } = useContext(EventContext);

  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <FeaturedEventsSection events={events} loading={loading} />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
