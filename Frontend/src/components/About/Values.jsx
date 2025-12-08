import { Target, Users, Award, Zap } from "lucide-react";
import ValueCard from "./ValueCard";

const Values = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To make event management accessible, efficient, and enjoyable for everyone.",
    },
    {
      icon: Users,
      title: "Community First",
      description: "Building connections and bringing people together through memorable experiences.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Delivering professional-grade tools and exceptional service to our users.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Constantly evolving with the latest technology to serve you better.",
    },
  ];

  return (
    <div className="mb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Our Values</h2>
        <p className="text-xl">
          The principles that guide everything we do
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {values.map((value, index) => (
          <ValueCard key={index} {...value} />
        ))}
      </div>
    </div>
  );
};

export default Values;
