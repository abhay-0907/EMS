import React from "react";
import { motion } from "framer-motion";

const FeatureCard = ({ icon: Icon, title, description }) => {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
      transition={{ duration: 0.1 }}
      className="bg-card p-6 rounded-xl border "
    >
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-blue-700"
      >
        <Icon className="w-6 h-6  text-white" />
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

export default FeatureCard;
