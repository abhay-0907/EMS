import { Link } from "react-router-dom";

const DesktopNav = ({ navLinks, isActive }) => {
  return (
    <div className="hidden font-black md:flex items-center gap-8 ">
      {navLinks.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className={`hover:text-blue-700 ${
            isActive(link.path) ? "text-blue-700 underline" : ""
          }`}
        >
          {link.name}
        </Link>
      ))}
    </div>
  );
};

export default DesktopNav;
