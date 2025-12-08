import React from "react";

const SectionHeader = ({ title, subtitle, align = "center" }) => {
  const alignmentClasses = {
    center: "text-center",
    left: "text-left",
  };

  return (
    <div className={alignmentClasses[align]}>
      <h2 className="text-4xl font-bold mb-4">{title}</h2>
      <p className="text-xl text-gray-600">{subtitle}</p>
    </div>
  );
};

export default SectionHeader;
