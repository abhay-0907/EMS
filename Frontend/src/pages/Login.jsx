import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // corrected import
import { AuthContext } from "../contexts/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(email, password); // call context login function
      navigate("/"); // redirect to home page after login
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="w-full min-h-screen flex justify-center items-center p-6">
  <div className="flex flex-col max-w-md w-full bg-transparent rounded-3xl shadow-2xl p-10 font-[poppinsRegular]">
    <div className="mb-8">
      <h1 className="text-center text-4xl font-extrabold">
        Welcome Back
      </h1>
      <p className="mt-2 text-center text-gray-600">
        Sign in to your account securely
      </p>
    </div>

    <form onSubmit={handleLogin}>
      <div className="flex flex-col gap-4">
        <label className="font-semibold text-gray-700">Email</label>
        <input
          className="text-md p-3 rounded-lg border border-gray-500  focus:outline-none focus:ring-2 focus:ring-blue-600 transition-shadow shadow-sm"
          type="email"
          placeholder="name@example.com"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="font-semibold text-gray-700">Password</label>
        <input
          className="text-md p-3 rounded-lg border border-gray-500  focus:outline-none focus:ring-2 focus:ring-blue-600 transition-shadow shadow-sm"
          type="password"
          placeholder="*******"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      {/* Optionally add Remember Me here */}

      <div className="my-6">
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-blue-700 text-white font-semibold hover: transition-transform transform hover:scale-[1.02] shadow-lg cursor-pointer"
        >
          Log in
        </button>
      </div>
    </form>

    <div className="text-center text-gray-600">
      Don't have an account?{" "}
      <Link to="/register" className="text-blue-500 font-semibold hover:underline">
        Sign up
      </Link>
    </div>
    <div className="text-right mt-4 text-gray-600">
      <Link to="/" className="text-blue-500 font-semibold hover:underline">
       Go-to Home
      </Link>
    </div>
  </div>
</div>
  );
};

export default Login;
