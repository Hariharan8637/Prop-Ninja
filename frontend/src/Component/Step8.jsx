import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/looo.png"; // adjust the path
import { useNavigate } from "react-router-dom";


export default function Step8() {
  const [stats, setStats] = useState({
    properties: 0,
    territories: 0,
    challenges: 0,
  });
   const [showThankYou, setShowThankYou] = useState(false);
   const navigate = useNavigate();



  // Store the username to show in the popup
  const [username, setUsername] = useState("User");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showPopup, setShowPopup] = useState(false); // Kingdom popup
  const [showSurvey, setShowSurvey] = useState(false); 
  const [surveyMessage, setSurveyMessage] = useState(""); // Add this at the top
// Survey popup
  const [surveyAnswers, setSurveyAnswers] = useState({
    betaTester: false,
    landGuard: false,
    partnerDistribute: false,
    partnerTech: false,
  });

  let rawUserId = localStorage.getItem("user_id");
  let userId = null;
  if (rawUserId) {
    if (rawUserId.startsWith("USER_")) rawUserId = rawUserId.replace("USER_", "");
    userId = Number(rawUserId);
  }

  const fadeIn = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  useEffect(() => {
  if (!userId || isNaN(userId)) {
    setError("User not found or invalid. Please log in again.");
    setLoading(false);
    return;
  }

  const fetchStats = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/kingdom/${userId}`);
      const data = await res.json();
      if (data.success) {
        let challengesCount = data.stats?.challengesIdentified ?? 0;

        // If no challenges from DB, set random 1 or 2
        if (!challengesCount || challengesCount <= 0) {
          challengesCount = Math.floor(Math.random() * 2) + 1; // 1 or 2
        }

        setStats({
          properties: data.stats?.propertiesReady || 0,
          territories: data.stats?.territoriesClaimed || 0,
          challenges: challengesCount,
        });
      } else {
        setError(data.error || "Failed to fetch kingdom data.");
      }
    } catch {
      setError("An error occurred while fetching your kingdom.");
    } finally {
      setLoading(false);
    }
  };

  fetchStats();
}, [userId]);

  const handleSurveyChange = (e) => {
    const { name, checked } = e.target;
    setSurveyAnswers((prev) => ({ ...prev, [name]: checked }));
  };

const handleSurveySubmit = async () => {
  if (!userId) return;

  try {
    const res = await fetch("http://localhost:5000/api/survey", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId, ...surveyAnswers }),
    });
    const data = await res.json();
    if (data.success) {
      setSurveyMessage("✅ Survey submitted successfully!");
      setShowThankYou(true);

      // ✅ NEW: If user selected Instagram option, go to map page
      if (surveyAnswers.print) {
        setTimeout(() => {
          navigate("/choose-map"); // redirect to new page
        }, 1000); // 1 second delay after thank-you popup
      }
    } else {
      setSurveyMessage(`❌ ${data.error || "Failed to submit survey"}`);
      setShowThankYou(true);
    }
  } catch (err) {
    setSurveyMessage("❌ Error connecting to server.");
    setShowThankYou(true);
  } finally {
    // Keep existing cleanup logic
    setTimeout(() => {
      setSurveyMessage("");
      setShowSurvey(false);
      setShowThankYou(false);
    }, 2000);
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-b from-[#25004a] to-[#100026] flex items-center justify-center p-4 md:p-12 text-white">
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeIn}
        className="w-full max-w-3xl bg-[#1a003d]/70 backdrop-blur-md rounded-3xl shadow-lg p-6 md:p-10 border border-purple-800/40 text-center"
      >
        {/* --- Existing Header & Stats --- */}
        <div className="flex flex-col items-center gap-3 mb-6">
          <div className="text-5xl md:text-6xl">👑</div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-pink-400">
            Behold Your Kingdom!
          </h1>
          <p className="text-purple-200 text-sm md:text-base">
            Every great kingdom starts with a single property.
          </p>
          <p className="text-purple-300 text-xs md:text-sm">
            Welcome to your Territory — your royal domain awaits!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: "🏗", label: "Properties Ready", value: stats.properties },
            { icon: "🗺", label: "Territories Claimed", value: stats.territories },
            { icon: "⚡", label: "Challenges Identified", value: stats.challenges },
          ].map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ scale: 1.05 }}
              className="bg-purple-900/30 rounded-xl p-4 border border-purple-800/40 flex flex-col items-center justify-center shadow-sm"
            >
              <div className="text-3xl md:text-4xl mb-1">{item.icon}</div>
              <div className="text-2xl font-bold text-purple-100">{item.value}</div>
              <div className="text-xs md:text-sm text-purple-300">{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Quest Section */}
        <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/30 rounded-2xl p-6 border border-purple-800/40 mb-8">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="text-4xl md:text-5xl">🏠</div>
            <h2 className="text-lg md:text-xl font-semibold text-purple-100">
              Your First Quest Awaits
            </h2>
            <div className="text-pink-400 font-semibold text-sm md:text-base">
              50 XP Reward
            </div>
            <p className="text-purple-200 text-sm md:text-base leading-snug">
              Complete Property Setup — Add details for your first property in My Kingdom.
            </p>
            <p className="text-purple-300 text-xs md:text-sm">
              Finish this to level up from <strong>ProperNaut</strong> to <strong>PropScout!</strong>
            </p>
          </div>
        </div>

        {/* CTA Button triggers popup */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => setShowPopup(true)}
          className="w-full rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 text-white px-6 py-3 font-semibold text-sm md:text-base shadow-lg hover:opacity-90 transition"
        >
          Enter My Kingdom
        </motion.button>

        <p className="mt-4 text-xs md:text-sm text-purple-300">
          A royal welcome awaits with your personalized quest!
        </p>
        <div className="mt-6 text-xs text-purple-400">Step 8 of 8</div>

        {/* --- Kingdom Popup Modal --- */}
        <AnimatePresence>
          {showPopup && (
            <motion.div
              className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-[#1a003d] rounded-3xl shadow-2xl max-w-lg w-full p-6 md:p-10 text-center text-white border border-purple-800/40"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
              >
                <div className="text-5xl mb-3">🎉</div>
                <h2 className="text-2xl font-bold text-pink-400 mb-2">Welcome to Your Kingdom!</h2>
                <p className="text-purple-200 mb-4">
                  🎊 Congratulations! Your PropNinja journey begins now 🎊
                </p>

                {/* Kingdom Stats */}
                <div className="grid grid-cols-1 gap-4 mb-6 text-left">
                  <div className="flex justify-between">🏰 Kingdom Established <span>{stats.territories} territories defined</span></div>
                  <div className="flex justify-between">🏠 Assets Registered <span>{stats.properties} properties ready</span></div>
                  <div className="flex justify-between">⚡ Challenges Identified <span>{stats.challenges} pain points</span></div>
                  <div className="flex justify-between">Level Up! <span>ProperNaut → Level 1</span></div>
                  <div className="flex justify-between">+50 XP Earned <span>Kingdom Builder</span></div>
                </div>

                {/* First Quest */}
                <div className="bg-purple-900/30 rounded-2xl p-4 mb-6 text-left">
                  <h3 className="text-lg font-semibold text-purple-100 mb-2">💰 Your First Quest</h3>
                  <p className="text-purple-300 text-sm">50 XP Reward</p>
                  <p className="text-purple-200 text-sm">
                    Set Up Rent Reminders — Configure automated rent collection for all properties
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => {
                      setShowPopup(false);
                      setShowSurvey(true);
                    }}
                    className="w-full rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 py-2 font-semibold hover:opacity-90 transition"
                  >
                    TakeUp your Journey Of PropNinja
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- Survey Popup Modal --- */}
    {/* --- Survey Popup Modal --- */}
<AnimatePresence>
  {showSurvey && (
    <motion.div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-[#1a003d] rounded-3xl shadow-2xl max-w-lg w-full p-6 md:p-10 text-left text-white border border-purple-800/40"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
      >
        <h2 className="text-2xl font-bold text-pink-400 mb-4">PropNinja Survey</h2>

        {/* Survey Message */}
        {surveyMessage && (
          <div className="text-center text-sm md:text-base text-green-400 mb-4">
            {surveyMessage}
          </div>
        )}

        <div className="flex flex-col gap-3 mb-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="address"
              checked={surveyAnswers.address}
              onChange={handleSurveyChange}
            />
            Would you like to receive your kingdom printed on fabric?
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="print"
              checked={surveyAnswers.print}
              onChange={handleSurveyChange}
            />
            Would you download it as an instagrammable square pic?
          </label>
          {/* <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="partnerDistribute"
              checked={surveyAnswers.partnerDistribute}
              onChange={handleSurveyChange}
            />
            Would you like to partner with us to distribute PropNinja?
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="partnerTech"
              checked={surveyAnswers.partnerTech}
              onChange={handleSurveyChange}
            />
            Would you like to Partner with us for technical use cases and joint GTM?
          </label> */}
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleSurveySubmit}
            className="w-full rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 py-2 font-semibold hover:opacity-90 transition"
          >
            Submit
          </button>
          <button
            onClick={() => setShowSurvey(false)}
            className="w-full rounded-xl border border-purple-500 py-2 font-semibold hover:bg-purple-800/40 transition"
          >
            Cancel
          </button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
<AnimatePresence>
  
  {showThankYou && (
   <motion.div
  className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
>
  <motion.div
    className="bg-[#1a003d] rounded-3xl shadow-2xl max-w-md w-full p-6 text-center text-white border border-purple-800/40"
    initial={{ scale: 0.8 }}
    animate={{ scale: 1 }}
    exit={{ scale: 0.8 }}
  >
    {/* Logo instead of text */}
    <img
  src={logo}
  alt="PropNinja Logo"
  className="mx-auto mb-4 w-32 h-auto"
/>


    <p className="text-gray-300 mb-4">
      Thank You for building the foundations of your Kingdom.
 <span className="text-pink-400"></span>!<br />
      We will get back to you with you custom Kingdom Map!

    </p>
  </motion.div>
</motion.div>

   
  )}
</AnimatePresence>

      </motion.div>
    </div>
  );
}