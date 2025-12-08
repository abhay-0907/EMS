import { Link } from "react-router-dom";

const AuthButtons = () => {
  return (
    <>
      <Link to="/Login">
        <button className="bg-blue-700 px-4 py-2 rounded-md text-white font-black">
          Login
        </button>
      </Link>
      <Link to="/Register">
        <button className="font-black hover:bg-blue-700 px-4 py-2 rounded-md hover:text-white">
          Get Started
        </button>
      </Link>
    </>
  );
};

export default AuthButtons;
