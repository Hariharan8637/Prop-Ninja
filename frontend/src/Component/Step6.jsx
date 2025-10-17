import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Step6() {
  const [customChallenge, setCustomChallenge] = useState("");
  const [selected, setSelected] = useState([]);
  const navigate = useNavigate();

  // ✅ Temporary hardcoded user ID (replace with real logged-in user)
  const userId = 1;

  const challenges = [
    { id: "lateRent", emoji: "💰", title: "Late Rent", desc: "Tenants paying rent late or not at all" },
    { id: "maintenance", emoji: "🧰", title: "Maintenance Issues", desc: "Emergency repairs and ongoing upkeep" },
    { id: "communication", emoji: "📞", title: "Tenant Communication", desc: "Complaints, conflicts, and drama" },
    { id: "tax", emoji: "📑", title: "Tax & Compliance", desc: "Paperwork, deadlines, and regulations" },
    { id: "tenants", emoji: "🔍", title: "Finding Good Tenants", desc: "Screening and selecting reliable tenants" },
    { id: "time", emoji: "⏰", title: "Time Management", desc: "Too many tasks, not enough hours" },
  ];

  const toggleChallenge = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  // ✅ Fetch existing data if any
useEffect(() => {
  const fetchStep5 = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/step5/${userId}`);
      if (!res.ok) throw new Error("Network response was not ok");

      const data = await res.json();

      setCustomChallenge(data.custom_challenges || "");
      setSelected(data.common_challenges || []);
    } catch (err) {
      console.error("❌ Fetch error:", err);
    }
  };

  fetchStep5();
}, []);


  // ✅ Save to backend
  const handleContinue = async () => {
  const payload = {
    user_id: userId,                  // must match an existing user in DB
    custom_challenges: customChallenge || "",
    common_challenges: selected,      // send array directly
  };

  try {
    const res = await fetch("http://localhost:5000/api/step5", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (data.success) {
      console.log("✅ Step5 saved successfully:", data);
      navigate("/security"); // proceed to next step
    } else {
      alert(data.error || "Failed to save Step5");
    }
  } catch (err) {
    console.error("❌ Step5 POST error:", err);
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-b from-[#25004a] to-[#100026] flex flex-col items-center justify-between text-white">
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeIn}
        className="w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-10 flex-1 flex flex-col"
      >
        <div className="text-center mb-10">
          <div className="text-5xl mb-2">⚡</div>
          <h1 className="text-3xl md:text-4xl font-bold text-pink-400 mb-2">
            Identify Your Challenges
          </h1>
          <p className="text-gray-300 text-sm sm:text-base">
            Every hero faces obstacles — what keeps you up at night?
          </p>
          <p className="text-xs sm:text-sm text-gray-400">
            We’ll tailor your journey to tackle these head-on.
          </p>
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-semibold text-purple-300 mb-2">
            Custom Challenge
          </h2>
          <textarea
            value={customChallenge}
            onChange={(e) => setCustomChallenge(e.target.value)}
            placeholder="My biggest struggle is..."
            rows={3}
            className="w-full bg-[#2b0056]/60 border border-purple-800 rounded-xl p-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 shadow-inner resize-none"
          />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold text-purple-300 mb-3">
            Common Challenges (Select all that apply):
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {challenges.map((ch) => {
              const isActive = selected.includes(ch.id);
              return (
                <motion.button
                  key={ch.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => toggleChallenge(ch.id)}
                  className={`text-left rounded-2xl border p-4 transition-all shadow-sm ${
                    isActive
                      ? "border-pink-500 bg-pink-500/20 shadow-pink-500/30"
                      : "border-purple-800 bg-[#2b0056]/60 hover:bg-[#3b0078]/50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">{ch.emoji}</div>
                    <div>
                      <div className="font-semibold text-white text-sm">
                        {ch.title}
                      </div>
                      <div className="text-xs text-gray-300 mt-1">{ch.desc}</div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Continue Button */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={handleContinue}
            className="bg-gradient-to-r from-pink-600 to-purple-600 px-6 py-3 rounded-lg font-semibold shadow-lg hover:opacity-90 transition w-full sm:w-auto"
          >
            Save & Continue →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
