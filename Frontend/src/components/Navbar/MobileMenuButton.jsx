import { Menu, X } from "lucide-react";

const MobileMenuButton = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  return (
    <button
      className="md:hidden"
      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      aria-label="Toggle menu"
    >
      {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
    </button>
  );
};

export default MobileMenuButton;
