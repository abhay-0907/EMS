import { Link, useLocation } from "react-router-dom";
import { Calendar, Menu, X } from "lucide-react";
import { useContext, useState, useRef, useEffect } from "react";
import { AuthContext } from "../contexts/AuthContext";



const  Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);
  const profileRef = useRef();

  const name = user?.username;
  const getInitial = (user) => name ? name[0].toUpperCase() : "?";

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Events", path: "/events" },
    { name: "About", path: "/about" },
  ];

  const isActive = (path) => location.pathname === path;

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg shadow-lg font-[poppinsRegular] ">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-17 ">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
              <Calendar className="w-6 h-6" />
            </div>
            <span className="text-2xl font-black">
              EventFlow
            </span>
          </Link>
          {/* Desktop Navigation */}
          <div className="hidden font-black md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`hover:text-blue-700  ${
                  isActive(link.path) ? "text-blue-700" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Auth/Profile Desktop */}
          <div className="hidden md:flex items-center gap-3">
            {!user && (
              <>
                <button className="bg-blue-700 px-4 py-2 rounded-md text-white font-black ">
                  <Link to="/Login">Login</Link>
                </button>
                <button className="font-black hover:bg-blue-700 px-4 py-2 rounded-md hover:text-white " >
                  <Link to="/Register">Get Started</Link>
                </button>
              </>
            )}
            {user && (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileDropdown((open) => !open)}
                  className="w-10 h-10 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-lg"
                  aria-label="Profile"
                >
                  {getInitial(user.name)}
                </button>
                {profileDropdown && (
                  <div className="absolute right-0 mt-2 w-44 bg-transparent rounded-lg shadow-lg z-50 py-2">
                    <div className="px-4 py-2 text-xs text-gray-600">{user.name}</div>
                    <Link
                      to="/profile"
                      className="block px-4 py-2 hover:bg-gray-100 text-sm"
                      onClick={() => setProfileDropdown(false)}
                    >
                      My Profile
                    </Link>
                    <Link
                      to="/createevent"
                      className="block px-4 py-2 hover:bg-gray-100 text-sm"
                      onClick={() => setProfileDropdown(false)}
                    >
                      Create Event
                    </Link>
                    <button
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-500"
                      onClick={() => {
                        logout();
                        setProfileDropdown(false);
                      }}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive(link.path) ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              {!user && (
                <div className="flex flex-col gap-2 pt-2">
                  <button className="bg-blue-700 px-4 py-2 rounded-md text-white font-black" onClick={() => setMobileMenuOpen(false)}>
                    <Link to="/Login">Login</Link>
                  </button>
                  <button className="bg-blue-700 px-4 py-2 rounded-md text-white font-black" onClick={() => setMobileMenuOpen(false)}>
                    <Link to="/Register">Get Started</Link>
                  </button>
                </div>
              )}
              {user && (
                <div className="pt-2">
                  <button
                    className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg mb-2"
                    onClick={() => setProfileDropdown((open) => !open)}
                  >
                    {getInitial(user.name)}
                  </button>
                  {profileDropdown && (
                    <div className="bg-white rounded-lg shadow-lg mt-1 z-50 py-2">
                      <div className="px-4 py-2 text-xs text-gray-600">{user.name}</div>
                      <Link
                        to="/profile"
                        className="block px-4 py-2 hover:bg-gray-100 text-sm"
                        
                      >
                        My Profile
                      </Link>
                      <Link
                        to="/createevent"
                        className="block px-4 py-2 hover:bg-gray-100 text-sm"
                        onClick={() => { setProfileDropdown(false); setMobileMenuOpen(false); }}
                      >
                        Create Event
                      </Link>
                      <button
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-500"
                        onClick={() => {
                          logout();
                          setProfileDropdown(false);
                          setMobileMenuOpen(false);
                        }}
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
