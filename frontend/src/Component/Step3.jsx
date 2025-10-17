import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Globe2, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Step3() {
  const navigate = useNavigate();
  const [region, setRegion] = useState("");
  const [type, setType] = useState("Custom");
  const [territories, setTerritories] = useState([]);
  const [loading, setLoading] = useState(false);

  // Track previous user_id to reset territories when a new user visits
  const [prevUserId, setPrevUserId] = useState(null);

  // Load territories from localStorage on mount & reset if new user
  useEffect(() => {
    const currentUserId = localStorage.getItem("user_id");
    if (!currentUserId) {
      navigate("/register");
      return;
    }

    // If user changed, clear previous data
    if (prevUserId && prevUserId !== currentUserId) {
      localStorage.removeItem("territories");
    }

    const saved = localStorage.getItem("territories");
    setTerritories(saved ? JSON.parse(saved) : []);

    setPrevUserId(currentUserId);
  }, [navigate, prevUserId]);

  // Save territories to localStorage whenever they change
  useEffect(() => {
    if (territories.length > 0) {
      localStorage.setItem("territories", JSON.stringify(territories));
    } else {
      localStorage.removeItem("territories");
    }
  }, [territories]);

  // Add new territory
  const handleAdd = () => {
    if (!region.trim()) return;

    const newTerritory = {
      id: Date.now(),
      name: region.trim(),
      type,
    };

    setTerritories((prev) => [newTerritory, ...prev]);
    setRegion("");
  };

  // Save to backend & continue
  const handleContinue = async () => {
    if (!territories.length) {
      alert("Add at least one territory first!");
      return;
    }

    const rawUserId = localStorage.getItem("user_id");
    if (!rawUserId) {
      alert("User not found. Please register first.");
      navigate("/register");
      return;
    }
    const user_id = rawUserId.replace("USER_", ""); // numeric id

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/location", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id,
          territories, // send all territories
        }),
      });

      const data = await response.json();
      if (!data.success) throw new Error(data.error || "Failed to save territories");

      navigate("/expertise");
    } catch (err) {
      console.error("Error saving territories:", err);
      alert(err.message || "Server error while saving territories.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#25004a] to-[#100026] text-white flex flex-col justify-between">
      {/* Top Section */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center mt-10 px-4 sm:px-8 md:px-12"
      >
        <Globe2 className="w-12 sm:w-14 h-12 sm:h-14 text-pink-300 mb-4" />
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-pink-300 mb-2">
          Define Your Territory
        </h1>
        <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-lg mb-8">
          Your kingdom needs territory. Where shall we plant your flag first?
          <br />
          <span className="text-gray-400 text-xs sm:text-sm">
            Territories help organize properties by local rules – start with your primary base.
          </span>
        </p>

        {/* Input Card */}
        <div className="bg-[#2b0056]/70 p-6 sm:p-8 rounded-2xl w-full max-w-xl shadow-lg">
          <h3 className="text-base sm:text-lg font-semibold text-green-400 mb-4 flex items-center gap-2 justify-center sm:justify-start">
            <Plus size={20} /> Add Territory
          </h3>

          <div className="flex flex-col md:flex-row gap-3 mb-4">
            <input
              type="text"
              placeholder="Enter city, state, or country..."
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="flex-1 px-4 py-2 bg-[#180034] border border-purple-700 rounded-lg text-gray-200 focus:outline-none focus:border-pink-400 text-sm sm:text-base"
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="bg-[#180034] border border-purple-700 rounded-lg px-4 py-2 text-gray-200 text-sm sm:text-base"
            >
              <option>Custom</option>
              <option>City</option>
              <option>State</option>
              <option>Country</option>
            </select>

            <button
              onClick={handleAdd}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white transition flex items-center justify-center"
            >
              <Plus size={20} />
            </button>
          </div>

          {/* Territory List */}
          {territories.length > 0 && (
            <div className="text-left mt-3 space-y-2 max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-800/50 scrollbar-track-transparent">
              {territories.map((r) => (
                <div
                  key={r.id}
                  className="bg-[#1a003d] border border-purple-800 px-4 py-2 rounded-lg text-gray-200 text-xs sm:text-sm flex justify-between items-center"
                >
                  <span className="truncate">{r.name}</span>
                  <span className="text-pink-300 text-xs">{r.type}</span>
                </div>
              ))}
            </div>
          )}

          {/* Continue Button */}
          <button
            disabled={!territories.length || loading}
            onClick={handleContinue}
            className={`w-full mt-6 py-3 rounded-lg font-semibold transition text-sm sm:text-base ${
              territories.length ? "bg-pink-600 hover:bg-pink-700" : "bg-pink-900/40 cursor-not-allowed"
            }`}
          >
            {loading ? "Saving..." : "Continue Building"}
          </button>
        </div>
      </motion.div>

      {/* Bottom Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 px-4 sm:px-10 py-6 mt-10 bg-[#0e0020]/50 border-t border-purple-700/30">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center gap-2 w-full sm:w-auto bg-white/10 hover:bg-white/20 px-5 sm:px-6 py-2 rounded-lg text-gray-300 transition text-sm sm:text-base"
        >
          <ChevronLeft size={18} /> Previous
        </button>

        <button
          onClick={() => navigate("/expertise")}
          className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-gray-300 px-5 sm:px-6 py-2 rounded-lg transition text-sm sm:text-base"
        >
          Skip to Kingdom
        </button>

        <button
          onClick={handleContinue}
          disabled={loading}
          className="flex items-center justify-center gap-2 w-full sm:w-auto bg-pink-600 hover:bg-pink-700 px-5 sm:px-6 py-2 rounded-lg font-semibold transition text-sm sm:text-base"
        >
          {loading ? "Saving..." : "Next"} <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
