import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Zap, Compass, Smile, Trophy } from "lucide-react";

export default function Step2() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0d0020] text-white flex flex-col justify-center items-center px-4 sm:px-8 md:px-12 py-10 md:py-20">

      {/* Main Content Container */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 w-full max-w-7xl">

        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <div className="flex justify-center lg:justify-start mb-6">
            <span className="text-6xl sm:text-7xl">🚀</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-pink-300 mb-4 leading-tight">
            From accidental landlord <br className="hidden sm:block" /> to expert in 30 days
          </h2>

          <p className="text-gray-300 text-base sm:text-lg mb-8">
            The stress-free way to manage rentals
          </p>

          {/* Badges */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mb-8">
            <div className="flex items-center gap-2 border border-green-400 px-4 py-2 rounded-full text-green-300 text-sm sm:text-base">
              <span>👑 ProperNaut Level</span>
            </div>
            <div className="flex items-center gap-2 border border-yellow-400 px-4 py-2 rounded-full text-yellow-300 text-sm sm:text-base">
              <span>⭐ 0 XP to start</span>
            </div>
          </div>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-pink-600 hover:bg-pink-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold shadow-lg shadow-pink-800/40 transition text-sm sm:text-base"
            onClick={() => navigate("/territory")}
          >
            👑 Begin Kingdom Building
          </motion.button>
        </motion.div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 bg-gradient-to-b from-[#3b007d] to-[#24004d] p-6 sm:p-8 rounded-3xl shadow-2xl w-full max-w-lg"
        >
          <h3 className="text-lg sm:text-xl font-semibold mb-6 text-center">
            Your Journey Includes:
          </h3>

          <div className="space-y-3 sm:space-y-4">
            {[
              {
                icon: <Zap className="text-yellow-400 mt-1" />,
                title: "Quick Setup",
                desc: "Property added in under 5 minutes",
              },
              {
                icon: <Compass className="text-pink-400 mt-1" />,
                title: "Guided Journey",
                desc: "Step-by-step expert coaching",
              },
              {
                icon: <Smile className="text-purple-300 mt-1" />,
                title: "Instant Relief",
                desc: "Automate tedious tasks immediately",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#24004d] p-4 sm:p-5 rounded-xl flex items-start gap-3 sm:gap-4"
              >
                {item.icon}
                <div>
                  <p className="font-bold text-sm sm:text-base">{item.title}</p>
                  <p className="text-gray-300 text-xs sm:text-sm">{item.desc}</p>
                </div>
              </div>
            ))}

            <div className="bg-gradient-to-r from-[#5d00b6] to-[#3a007a] p-4 sm:p-5 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-2">
              <div className="text-center sm:text-left">
                <p className="text-xs sm:text-sm text-gray-200">
                  Complete this journey to unlock your first quest and earn
                </p>
                <p className="text-yellow-400 font-bold text-base sm:text-lg">
                  50 XP 🏆
                </p>
              </div>
              <Trophy className="text-yellow-400 flex-shrink-0" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer Buttons */}
      <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 w-full px-2 sm:px-0">
        <button
          className="w-full sm:w-auto bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition text-sm sm:text-base"
          onClick={() => navigate("/")}
        >
          ← Previous
        </button>

        <button
          className="w-full sm:w-auto bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg font-semibold transition text-sm sm:text-base"
          onClick={() => navigate("/territory")}
        >
          Next →
        </button>

        <button
          className="w-full sm:w-auto bg-white/10 text-white px-6 py-3 rounded-lg hover:bg-white/20 transition text-sm sm:text-base"
          onClick={() => navigate("/territory")}
        >
          Skip to Kingdom
        </button>
      </div>
    </div>
  );
}