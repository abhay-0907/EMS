import React from "react";

import SectionHeader from "./SectionHeader";
import FeatureCard from "./FeatureCard";
import { features } from "../../data/features";

const FeaturesSection = () => {
  return (
    <section className="relative py-20 font-[poppinsRegular] overflow-hidden">
      
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-16">
          <SectionHeader
            title="Why Choose EventFlow?"
            subtitle="Everything you need to create successful events"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
