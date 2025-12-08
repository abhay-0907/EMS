import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center group">
      <div className="w-10 h-10 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
        <Calendar className="w-6 h-6" />
      </div>
      <h1 className="text-3xl font-black text-blue-700">Evanto</h1>
    </Link>
  );
};

export default Logo;
