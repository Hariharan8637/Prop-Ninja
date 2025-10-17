import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/looo.png";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", email: "", location: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("http://localhost:5000/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Registration failed");

      localStorage.setItem("user_id", "USER_" + data.user_id);
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleButtonClick = () => {
    if (!success) handleSubmit();
    else navigate("/entry");
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-[#0b0b24] to-[#1b0f3b] px-4 relative">
      {/* 🧭 Logo */}
      <motion.img
        src={logo}
        alt="PropNinja Logo"
        className="w-40 h-40 mb-6 object-contain"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      />

      {/* 🏰 Form Card */}
      <motion.div
        className="bg-white/10 backdrop-blur-md shadow-xl rounded-2xl p-8 w-full max-w-md border border-white/20"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold mb-4 text-center text-pink-400">
          🏰 Welcome to PropNinja
        </h1>
        <p className="text-gray-300 text-sm text-center mb-6">
          Begin your journey to becoming a{" "}
          <span className="font-semibold text-purple-400">PropNinja</span>!
        </p>

        {/* Inputs only if not success */}
        {!success && (
          <>
            {["name", "phone", "email", "location"].map((field) => (
              <input
                key={field}
                type={field === "email" ? "email" : "text"}
                name={field}
                value={form[field]}
                onChange={handleChange}
                placeholder={`Enter your ${field}`}
                className="w-full mb-3 px-4 py-2 rounded-md bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            ))}
          </>
        )}

        {error && <p className="text-red-400 text-sm mb-3 text-center">{error}</p>}

        {/* Single dynamic button */}
        <motion.button
          disabled={loading}
          onClick={handleButtonClick}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50 mt-4"
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {loading
            ? "Registering..."
            : success
            ? "Continue with Onboarding →"
            : "Continue"}
        </motion.button>
      </motion.div>
    </div>
  );
}
