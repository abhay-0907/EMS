import { Link } from "react-router-dom";

const MobileMenu = ({
  mobileMenuOpen,
  setMobileMenuOpen,
  navLinks,
  isActive,
  user,
  logout,
  profileDropdown,
  setProfileDropdown,
}) => {
  if (!mobileMenuOpen) return null;

  const getInitial = () => {
    const name = user?.username;
    return name ? name[0].toUpperCase() : "?";
  };

  return (
    <div className="md:hidden py-4 border-t border-border">
      <div className="flex flex-col items-center-safe gap-4">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setMobileMenuOpen(false)}
             className={`hover:text-blue-700 font-black ${
            isActive(link.path) ? "text-blue-700" : ""
          }`}
          >
            {link.name}
          </Link>
        ))}
        
        {!user ? (
          <div className="flex items-center-safe flex-col gap-2 pt-2">
            <Link to="/Login" onClick={() => setMobileMenuOpen(false)}>
              <button className="bg-blue-700 px-4 py-2 rounded-md text-white font-black ">
                Login
              </button>
            </Link>
            <Link to="/Register" onClick={() => setMobileMenuOpen(false)}>
              <button className="bg-blue-700 px-4 py-2 rounded-md text-white font-black ">
                Get Started
              </button>
            </Link>
          </div>
        ) : (
          <div className="pt-2">
            <button
              className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg mb-2"
              onClick={() => setProfileDropdown((open) => !open)}
            >
              {getInitial()}
            </button>
            {profileDropdown && (
              <div className="bg-white rounded-lg shadow-lg mt-1 z-50 py-2">
                <div className="px-4 py-2 text-xs text-gray-600">{user.name}</div>
                <Link
                  to="/profile"
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    setProfileDropdown(false);
                    setMobileMenuOpen(false);
                  }}
                >
                  My Profile
                </Link>
                <Link
                  to="/createevent"
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    setProfileDropdown(false);
                    setMobileMenuOpen(false);
                  }}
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
  );
};

export default MobileMenu;
