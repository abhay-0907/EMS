import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // corrected import
import { AuthContext } from "../contexts/AuthContext";
import { toast } from "react-toastify";
import LoginComponent from "../components/Auth/LoginComponent";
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
      toast.error(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <LoginComponent handleLogin={handleLogin} setEmail={setEmail} setPassword={setPassword}/>
  );
};

export default Login;
