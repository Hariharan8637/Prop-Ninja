import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Hardcoded credentials
    if (username === "propninja" && password === "prop@2025") {
      setError("");
      navigate("/userdata"); // Navigate on successful login
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-900 p-4">
      <form
        onSubmit={handleLogin}
        className="bg-[#1a003d] p-8 rounded-2xl shadow-lg w-full max-w-sm text-center"
      >
        <h2 className="text-2xl font-bold text-pink-400 mb-6">Admin Login</h2>
        {error && <p className="text-red-400 mb-4">{error}</p>}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg border border-purple-600 bg-[#2a0055] text-white"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 rounded-lg border border-purple-600 bg-[#2a0055] text-white"
        />

        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 rounded-xl font-semibold hover:opacity-90 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
