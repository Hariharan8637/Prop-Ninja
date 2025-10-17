import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Star, Target, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Step4() {
  const navigate = useNavigate();
  const [experience, setExperience] = useState(0);
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);

  // ✅ Load saved data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("experience_data");
    if (saved) {
      const parsed = JSON.parse(saved);
      setExperience(parsed.experience ?? 0);
      setRating(parsed.rating ?? 0);
    }
  }, []);

  // ✅ Rating labels and descriptions
  const getRatingText = () => {
    if (rating <= 1) return { label: "Beginner", desc: "Just getting started" };
    if (rating === 2) return { label: "Novice", desc: "Learning the ropes" };
    if (rating === 3) return { label: "Intermediate", desc: "Getting comfortable" };
    if (rating === 4) return { label: "Pro", desc: "You’ve got this!" };
    return { label: "Master", desc: "You’re a property ninja!" };
  };

  const { label, desc } = getRatingText();

  // ✅ Save experience + rating
  const handleSubmit = async () => {
    const user_id = localStorage.getItem("user_id")?.replace("USER_", "");
    if (!user_id) {
      alert("User not found. Please register first.");
      navigate("/register");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/experience", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id,
          years_experience: Number(experience),
          rating,
        }),
      });

      const data = await response.json();
      if (!data.success) throw new Error(data.error || "Failed to save experience");

      // ✅ Save locally (for continuity within same session)
      localStorage.setItem(
        "experience_data",
        JSON.stringify({ experience: Number(experience), rating })
      );

      // ✅ Clear the data so the next user starts fresh
      localStorage.removeItem("experience_data");

      // (Optional) also clear user_id if you want a completely fresh start:
      // localStorage.removeItem("user_id");

      navigate("/portfolio");
    } catch (err) {
      console.error("Error saving experience:", err);
      alert(err.message || "Server error while saving experience data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#25004a] to-[#100026] text-white flex flex-col justify-between">
      {/* Header */}
      <div className="w-full flex justify-between items-center px-4 sm:px-10 py-4 bg-[#0e0020]/50 border-b border-purple-700/30" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mt-10 px-4 sm:px-6"
      >
        <Target className="w-12 h-12 sm:w-16 sm:h-16 text-pink-300 mx-auto mb-4" />
        <h1 className="text-2xl sm:text-3xl font-bold text-pink-300 mb-2">
          Declare Your Expertise
        </h1>
        <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto mb-8">
          Every master started somewhere. Where are you on your property journey?
        </p>

        {/* 🎚 Years of Experience */}
        <div className="bg-[#2b0056]/70 p-5 sm:p-6 rounded-2xl max-w-xl mx-auto shadow-lg mb-6">
          <h3 className="text-base sm:text-lg font-semibold mb-4 text-blue-300 text-left">
            Years of Experience
          </h3>
          <input
            type="range"
            min="0"
            max="15"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full h-3 bg-purple-800 rounded-lg appearance-none cursor-pointer accent-pink-500"
            style={{ WebkitAppearance: "none" }}
          />
          <div className="flex justify-between text-xs sm:text-sm text-gray-400 mt-2">
            <span>0 years</span>
            <span>15+ years</span>
          </div>
          <p className="text-2xl sm:text-3xl text-white font-bold mt-4">
            {experience} years
          </p>
        </div>

        {/* ⭐ Star Rating */}
        <div className="bg-[#2b0056]/70 p-5 sm:p-6 rounded-2xl max-w-xl mx-auto shadow-lg mb-6">
          <h3 className="text-base sm:text-lg font-semibold mb-3 text-yellow-400 text-left">
            Self-Assessment Rating
          </h3>

          <div className="flex justify-center gap-2 mb-2">
            {[1, 2, 3, 4, 5].map((num) => (
              <Star
                key={num}
                size={28}
                fill={num <= rating ? "yellow" : "none"}
                stroke="currentColor"
                className={`cursor-pointer ${
                  num <= rating ? "text-yellow-400" : "text-gray-500"
                }`}
                onClick={() => setRating(num)}
              />
            ))}
          </div>

          {rating > 0 && (
            <>
              <p className="text-lg sm:text-xl text-yellow-400 font-bold">{label}</p>
              <p className="text-gray-300 text-sm sm:text-base mb-4">{desc}</p>

              {/* 👶 ProperNaut Mode → only for low ratings */}
              {rating > 1 && (
  <div className="bg-[#1a003d]/60 mt-6 p-4 rounded-lg border border-purple-800 text-center">
    <p className="text-blue-300 font-semibold text-base sm:text-lg">
      👶 ProperNaut Mode Activated
    </p>
    <p className="text-gray-300 text-xs sm:text-sm mt-1">
      We'll customize your journey with the right level of guidance and advanced features.
    </p>
  </div>
)}

            </>
          )}
        </div>

        {/* 🔘 Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={loading || rating === 0}
          className="bg-gradient-to-r from-pink-600 to-purple-600 hover:opacity-90 px-6 sm:px-8 py-3 rounded-lg font-semibold shadow-lg shadow-pink-800/40 transition text-sm sm:text-base disabled:opacity-50"
        >
          {loading ? "Saving..." : "⚡ Continue to Portfolio"}
        </button>
      </motion.div>

      {/* Footer Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0 px-4 sm:px-10 py-6 mt-10 bg-[#0e0020]/50 border-t border-purple-700/30">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 px-5 sm:px-6 py-2 rounded-lg text-gray-300 transition text-sm sm:text-base w-full sm:w-auto"
        >
          <ChevronLeft size={18} /> Previous
        </button>

        <button
          onClick={() => navigate("/portfolio")}
          className="bg-white/10 hover:bg-white/20 text-gray-300 px-5 sm:px-6 py-2 rounded-lg transition text-sm sm:text-base w-full sm:w-auto"
        >
          Skip to Portfolio
        </button>

        <button
          onClick={handleSubmit}
          disabled={loading || rating === 0}
          className="flex items-center justify-center gap-2 bg-pink-600 hover:bg-pink-700 px-5 sm:px-6 py-2 rounded-lg font-semibold transition text-sm sm:text-base w-full sm:w-auto disabled:opacity-50"
        >
          {loading ? "Saving..." : "Next"} <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
