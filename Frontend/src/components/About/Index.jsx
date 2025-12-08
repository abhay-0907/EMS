import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar/Index";
import Hero from "./Hero";
import Story from "./Story";
import Values from "./Values";

const AboutComponent = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="pt-24 pb-20 font-[poppinsRegular]">
        <div className="px-4">
          <Hero />
          <Story />
          <Values />
        </div>
      </div>
    </div>
  );
};

export default AboutComponent;
