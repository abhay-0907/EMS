import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom"; // corrected import
import axios from "axios";
import { AuthContext } from "../contexts/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      // 1️⃣ Create user
      await axios.post("http://localhost:5000/user/auth/register", {
        username,
        email,
        password,
      });

      // 2️⃣ Auto-login using context
      await login(email, password);

      // 3️⃣ Redirect to home page
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    // <div className="w-full h-screen flex justify-center items-center">
    //   <div className="flex flex-col max-w-1/3 p-10 border">
    //     <div className="mb-10">
    //       <h1 className="text-center text-3xl font-bold">Welcome</h1>
    //       <p className="font-normal text-stone-500">
    //         Sign in to your account or create a new one
    //       </p>
    //     </div>

    //     <form onSubmit={handleRegister}>
    //       <div className="flex flex-col gap-2">
    //         <label className="font-bold">Username</label>
    //         <input
    //           type="text"
    //           className="text-md p-2 rounded-lg active:outline-1 outline-blue-800 border"
    //           placeholder="Username"
    //           onChange={(e) => setUsername(e.target.value)}
    //           required
    //         />

    //         <label className="font-bold">Email</label>
    //         <input
    //           type="email"
    //           className="text-md p-2 rounded-lg active:outline-1 outline-blue-800 border"
    //           placeholder="name@example.com"
    //           onChange={(e) => setEmail(e.target.value)}
    //           required
    //         />

    //         <label className="font-bold">Password</label>
    //         <input
    //           type="password"
    //           className="text-md p-2 rounded-lg active:outline-1 outline-blue-800 border"
    //           placeholder="*******"
    //           onChange={(e) => setPassword(e.target.value)}
    //           required
    //         />
    //       </div>

    //       <div className="my-3">
    //         <button
    //           type="submit"
    //           className="p-2 bg-blue-600 text-white font-normal rounded-lg w-full border cursor-pointer hover:bg-blue-500"
    //         >
    //           Sign up
    //         </button>
    //       </div>
    //     </form>

    //     <div>
    //       <p className="text-stone-500">
    //         Already have an account?{" "}
    //         <Link to="/login" className="text-blue-500">
    //           Login
    //         </Link>
    //       </p>
    //     </div>
    //   </div>
    // </div>
    <div className="w-full min-h-screen flex justify-center items-center">
  <div className="flex flex-col max-w-md w-full bg-white rounded-3xl shadow-2xl p-10">
    <div className="mb-8">
      <h1 className="text-center text-4xl font-extrabold bg-gradient-to-r from-purple-700 to-pink-600 bg-clip-text text-transparent">
        Welcome
      </h1>
      <p className="mt-2 text-center text-gray-600">
        Sign in to your account or create a new one
      </p>
    </div>

    <form onSubmit={handleRegister}>
      <div className="flex flex-col gap-4">
        <label className="font-semibold text-gray-700">Username</label>
        <input
          type="text"
          className="text-md p-3 rounded-xl border border-gray-300 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow shadow-sm"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label className="font-semibold text-gray-700">Email</label>
        <input
          type="email"
          className="text-md p-3 rounded-xl border border-gray-300 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow shadow-sm"
          placeholder="name@example.com"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="font-semibold text-gray-700">Password</label>
        <input
          type="password"
          className="text-md p-3 rounded-xl border border-gray-300 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow shadow-sm"
          placeholder="*******"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <div className="my-6">
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:from-purple-700 hover:to-pink-600 transition-transform transform hover:scale-[1.02] shadow-lg"
        >
          Sign up
        </button>
      </div>
    </form>

    <div className="text-center text-gray-600">
      Already have an account?{" "}
      <Link to="/login" className="text-pink-500 font-semibold hover:underline">
        Login
      </Link>
    </div>
  </div>
</div>

  );
};

export default Register;
