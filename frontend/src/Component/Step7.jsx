import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Step7() {
  const [offlineEnabled, setOfflineEnabled] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  // ✅ Get logged-in user ID from localStorage
  const userId = localStorage.getItem("user_id")?.replace("USER_", "");

  useEffect(() => {
    if (!userId) {
      alert("User not found! Please register again.");
      navigate("/register");
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:5000/users/${userId}`);
        if (!res.ok) throw new Error("User fetch failed");
        const data = await res.json();

        // Ensure data.user exists before accessing properties
        if (data && data.user) {
          setName(data.user.name || "");
          setEmail(data.user.email || "");
          setPhone(data.user.phone || "");
        } else {
          console.warn("User not found or invalid response");
        }
      } catch (err) {
        console.error("❌ Fetch user error:", err);
      }
    };

    fetchUser();
  }, [userId, navigate]);

  const fadeIn = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  const handleContinue = (provider) => {
    if (!name || !email || !phone) {
      alert("Please enter your Name, Email, and Phone Number before continuing.");
      return;
    }

    // Optionally, send the user details to backend here before navigating
    console.log({ userId, name, email, phone, offlineEnabled, analyticsEnabled });

    alert(`✅ Signed in successfully via ${provider}`);
    navigate("/kingdom");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#25004a] to-[#100026] flex items-start justify-center p-4 md:p-12 text-white">
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeIn}
        className="w-full max-w-3xl bg-[#1a003d]/60 backdrop-blur-sm rounded-3xl shadow-lg p-6 md:p-10 border border-purple-800/40"
      >
        <h3 className="text-sm font-semibold text-purple-300 mb-2">Your Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-[#2b0056]/60 border border-purple-800/60 rounded-lg px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-pink-400"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-[#2b0056]/60 border border-purple-800/60 rounded-lg px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-pink-400"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="bg-[#2b0056]/60 border border-purple-800/60 rounded-lg px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-pink-400"
          />
        </div>

        <div className="flex items-center justify-center my-6">
          <div className="flex-1 h-px bg-purple-800/40"></div>
          <span className="px-3 text-xs text-gray-400 uppercase tracking-wider">OR</span>
          <div className="flex-1 h-px bg-purple-800/40"></div>
        </div>

        <div className="mb-8">
          <h3 className="text-sm font-semibold text-purple-300 mb-2">Choose Sign-In Method</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {["MagicPlay ID", "Google", "Meta"].map((provider) => (
              <motion.button
                key={provider}
                whileTap={{ scale: 0.95 }}
                className="rounded-xl border border-purple-800 bg-[#2b0056]/60 hover:bg-[#3b0078]/50 text-sm font-medium py-3 text-gray-200 shadow-sm"
                onClick={() => handleContinue(provider)}
              >
                {provider}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-sm font-semibold text-purple-300 mb-2">Your Security Settings</h3>
          <div className="space-y-3 text-sm text-gray-200">
            <div className="flex items-center justify-between bg-[#2b0056]/60 rounded-lg px-3 py-2 border border-purple-800/60">
              <span>Offline Storage:</span>
              <button
                onClick={() => setOfflineEnabled(!offlineEnabled)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                  offlineEnabled
                    ? "bg-pink-600/30 text-pink-300"
                    : "bg-purple-900/30 text-gray-400"
                }`}
              >
                {offlineEnabled ? "Enabled" : "Disabled"}
              </button>
            </div>

            <div className="flex items-center justify-between bg-[#2b0056]/60 rounded-lg px-3 py-2 border border-purple-800/60">
              <span>Analytics Sharing:</span>
              <button
                onClick={() => setAnalyticsEnabled(!analyticsEnabled)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                  analyticsEnabled
                    ? "bg-pink-600/30 text-pink-300"
                    : "bg-purple-900/30 text-gray-400"
                }`}
              >
                {analyticsEnabled ? "Enabled" : "Disabled"}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto rounded-lg border border-purple-800/50 bg-[#2b0056]/60 hover:bg-[#3b0078]/50 px-4 py-2 text-sm text-gray-300 font-medium transition"
          >
            ← Previous
          </button>

          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => handleContinue("MagicPlay ID")}
            className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:opacity-90 text-white px-4 py-2 font-semibold text-sm shadow-lg"
          >
            Enter My Kingdom
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
