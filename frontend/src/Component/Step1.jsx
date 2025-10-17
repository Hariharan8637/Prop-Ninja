import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Instagram, Linkedin, Users, Zap } from "lucide-react";
import { useState } from "react";

export default function Step1() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(false);

  const options = [
    {
      title: "Instagram",
      desc: "Show friends your empire-building skills",
      color: "from-pink-500 to-purple-500",
      icon: <Instagram size={28} />,
    },
    {
      title: "LinkedIn",
      desc: "Join 50K+ professionals building wealth",
      color: "from-blue-500 to-indigo-500",
      icon: <Linkedin size={28} />,
    },
    {
      title: "Friend Referral",
      desc: "Special rewards await when you join friends",
      color: "from-green-500 to-emerald-500",
      icon: <Users size={28} />,
    },
    {
      title: "Advertisement",
      desc: "From accidental landlord to expert in 30 days",
      color: "from-orange-500 to-yellow-500",
      icon: <Zap size={28} />,
    },
  ];

  const handleSelect = async (option) => {
    if (loading) return;
    setSelected(option.title);
    setLoading(true);

    try {
      // ✅ Get user_id from localStorage (set after registration)
      const storedId = localStorage.getItem("user_id");
      if (!storedId) {
        alert("No user found! Please register first.");
        navigate("/register");
        return;
      }

      // Extract numeric ID part
      const user_id = storedId.replace("USER_", "");

      // ✅ Save selection to backend
      const response = await fetch("http://localhost:5000/api/source", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id, source: option.title }),
      });

      const data = await response.json();
      if (!data.success) throw new Error("Failed to save selection");

      // ✅ Move to next page
      setTimeout(() => navigate("/welcome"), 400);
    } catch (error) {
      console.error("Error saving source:", error);
      alert("Failed to save your selection. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#140038] to-[#350050] text-white flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 text-center">
        Start Here
      </h1>
      <p className="text-sm sm:text-lg text-gray-300 mb-8 sm:mb-10 text-center">
        Help us personalize your kingdom-building journey
      </p>
      <p className="text-sm sm:text-lg text-gray-300 mb-8 sm:mb-10 text-center">
       How did you get to know about us? 

      </p>

      {/* Option Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full max-w-3xl">
        {options.map((opt) => (
          <motion.div
            key={opt.title}
            whileHover={{ scale: 1.05 }}
            onClick={() => handleSelect(opt)}
            className={`p-4 sm:p-6 rounded-xl bg-gradient-to-r ${opt.color} cursor-pointer text-center shadow-lg border-2 transition-all duration-300 
              ${selected === opt.title ? "border-yellow-400 shadow-yellow-400/50" : "border-transparent"}
              ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
          >
            <div className="flex flex-col items-center gap-2">
              <div className="bg-white/20 p-3 rounded-full">{opt.icon}</div>
              <h2 className="text-lg sm:text-xl font-semibold mt-2">{opt.title}</h2>
              <p className="text-xs sm:text-sm mt-1 text-gray-100">{opt.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center">
        <button
          className="px-6 py-2 bg-gray-700 rounded-lg opacity-70 cursor-not-allowed w-full sm:w-auto"
          disabled
        >
          Previous
        </button>
        <button
          className={`px-6 py-2 rounded-lg transition w-full sm:w-auto ${
            selected && !loading
              ? "bg-pink-600 hover:bg-pink-700"
              : "bg-gray-700 opacity-70 cursor-not-allowed"
          }`}
          onClick={() => selected && !loading && handleSelect({ title: selected })}
          disabled={!selected || loading}
        >
          {loading ? "Saving..." : "Next →"}
        </button>
      </div>
    </div>
  );
}
