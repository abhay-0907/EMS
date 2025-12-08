import { useLocation } from "react-router-dom";
import { useState } from "react";
import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import AuthButtons from "./AuthButtons";
import ProfileMenu from "./ProfileMenu";
import MobileMenuButton from "./MobileMenuButton";
import MobileMenu from "./MobileMenu";
import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Events", path: "/events" },
  { name: "About", path: "/about" },
];

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md shadow-lg font-[poppinsRegular]">
      <div className="w-full">
        <div className="flex items-center justify-between h-18 px-6 md:px-8">
          <Logo />
          
          <DesktopNav navLinks={navLinks} isActive={isActive} />

          <div className="hidden md:flex items-center gap-3">
            {!user ? (
              <AuthButtons />
            ) : (
              <ProfileMenu
                user={user}
                logout={logout}
                profileDropdown={profileDropdown}
                setProfileDropdown={setProfileDropdown}
              />
            )}
          </div>

          <MobileMenuButton
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
          />
        </div>

        <MobileMenu
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          navLinks={navLinks}
          isActive={isActive}
          user={user}
          logout={logout}
          profileDropdown={profileDropdown}
          setProfileDropdown={setProfileDropdown}
        />
      </div>
    </nav>
  );
};

export default Navbar;
