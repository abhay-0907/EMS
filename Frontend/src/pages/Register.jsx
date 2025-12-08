import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom"; // corrected import
import axios from "axios";
import { AuthContext } from "../contexts/AuthContext";
import RegisterComponent from "../components/Auth/RegisterComponent";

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
   <RegisterComponent handleRegister={handleRegister} setEmail={setEmail} setPassword={setPassword} setUsername={setUsername} />
  );
};

export default Register;
