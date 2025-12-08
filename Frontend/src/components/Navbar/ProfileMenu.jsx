import { Link } from "react-router-dom";
import { useRef } from "react";
import { User } from "lucide-react";

const ProfileMenu = ({ user, logout, profileDropdown, setProfileDropdown }) => {
  const profileRef = useRef();
  const name = user?.username;
  console.log(user)
  const getInitial = () => (name ? name[0].toUpperCase() : <User/>);

  return (
    <div className="relative" ref={profileRef}>
      <button
        onClick={() => setProfileDropdown((open) => !open)}
        className="w-10 h-10 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-lg"
        aria-label="Profile"
      >
        {getInitial()}
      </button>
      {profileDropdown && (
        <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-lg z-50 py-2">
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
  );
};

export default ProfileMenu;
