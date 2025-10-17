import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Home as HomeIcon,
  Building2 as BuildingIcon,
  TreePine as TreeIcon,
  MapPin as MapPinIcon,
} from "lucide-react";

export default function Step5Portfolio() {
  const navigate = useNavigate();

  // ✅ Get user_id from localStorage and clean prefix
  const rawUserId = localStorage.getItem("user_id");
  const user_id = rawUserId?.replace("USER_", ""); // remove prefix if exists

  if (!user_id) {
    console.warn("No user_id found in localStorage! Redirecting to register...");
  }

  const initialCounts = {
    residential: 0,
    commercial: 0,
    agricultural: 0,
    land: 0,
  };

  const [counts, setCounts] = useState(initialCounts);
  const total = useMemo(
    () => Object.values(counts).reduce((acc, v) => acc + Number(v || 0), 0),
    [counts]
  );

  const cards = [
    {
      key: "residential",
      title: "Residential",
      desc: "Houses, apartments, condos",
      icon: <HomeIcon className="w-6 h-6" />,
      bg: "from-indigo-400 to-indigo-500",
    },
    {
      key: "commercial",
      title: "Commercial",
      desc: "Offices, retail, warehouses",
      icon: <BuildingIcon className="w-6 h-6" />,
      bg: "from-emerald-400 to-emerald-500",
    },
    {
      key: "agricultural",
      title: "Agricultural",
      desc: "Farmland, orchards, ranches",
      icon: <TreeIcon className="w-6 h-6" />,
      bg: "from-amber-400 to-amber-500",
    },
    {
      key: "land",
      title: "Land",
      desc: "Vacant lots, development plots",
      icon: <MapPinIcon className="w-6 h-6" />,
      bg: "from-pink-400 to-pink-500",
    },
  ];

  const adjust = (key, delta) => {
    setCounts((c) => {
      const next = Math.max(0, (Number(c[key] || 0) + delta));
      return { ...c, [key]: next };
    });
  };

  const quickAdd = (key, amount) => adjust(key, amount);

  const handleNext = async () => {
    if (!user_id) {
      alert("User not logged in! Please register first.");
      navigate("/register");
      return;
    }

    console.log("Sending to backend:", { user_id, property: counts });

    try {
      const res = await fetch("http://localhost:5000/step4", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id, property: counts }),
      });

      let data;
      try {
        data = await res.json();
      } catch {
        console.warn("Backend returned non-JSON:", await res.text());
        data = { success: false };
      }

      if (!data.success) {
        console.error("Failed to save portfolio:", data);
        alert(data.message || "Could not save portfolio. Try again.");
        return;
      }
    } catch (err) {
      console.error("Could not save portfolio:", err);
      alert("Network error. Could not save portfolio.");
      return;
    }

    navigate("/challenges");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0033] to-[#350050] text-white flex flex-col">
      {/* Header */}
      <header className="px-6 md:px-12 py-6 border-b border-purple-800/30 bg-[#0e0020]/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="text-gray-300 hover:text-white rounded-md px-3 py-1"
            >
              ← Exit
            </button>
            <h1 className="text-xl md:text-2xl font-semibold text-pink-300">
              Kingdom Builder Journey
            </h1>
          </div>
          <div className="px-3 py-1 rounded-full bg-[#1a003d] border border-yellow-400 text-yellow-400 text-sm">
            👑 ProperNaut
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col items-center py-12 px-6">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 shadow-lg">
              🏰
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-pink-300 mt-6">
              Build Your Property Arsenal
            </h2>
            <p className="text-gray-300 mt-3 max-w-2xl mx-auto">
              All kingdoms need strongholds. What’s in your property portfolio?
              <span className="block text-sm text-gray-400 mt-2">
                Start with your most valuable assets — you can add more later
              </span>
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.map((card) => (
              <motion.div
                key={card.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl p-6 bg-gradient-to-b from-[#2a004c] to-[#2a0040] border border-purple-800/40 shadow-lg"
              >
                <div className="flex items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${card.bg} text-white shadow`}
                    >
                      {card.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{card.title}</h3>
                      <p className="text-sm text-gray-300">{card.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => adjust(card.key, -1)}
                      className="w-10 h-10 rounded-lg bg-[#1b1030] border border-purple-800/50 flex items-center justify-center text-white/80 hover:bg-[#221435] transition"
                    >
                      −
                    </button>
                    <div className="text-xl font-bold min-w-[40px] text-center">{counts[card.key]}</div>
                    <button
                      onClick={() => adjust(card.key, +1)}
                      className="w-10 h-10 rounded-lg bg-[#1b1030] border border-purple-800/50 flex items-center justify-center text-white/80 hover:bg-[#221435] transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-4 mt-4 text-sm text-gray-300">
                  <span className="text-xs">Quick add:</span>
                  {[1, 5, 10].map((n) => (
                    <button
                      key={n}
                      onClick={() => quickAdd(card.key, n)}
                      className="text-xs px-2 py-1 rounded text-gray-300 hover:text-white"
                    >
                      +{n}
                    </button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Portfolio Summary */}
          <div className="mt-10 rounded-2xl p-8 max-w-3xl mx-auto bg-gradient-to-r from-[#2b004f] to-[#4a1766] border border-purple-800/40">
            <h4 className="text-lg font-semibold text-center">Portfolio Summary</h4>
            {total === 0 ? (
              <div className="text-center text-gray-400 mt-6">
                <p className="text-xl">No properties yet</p>
                <p className="text-sm mt-2">Add at least one property to start building your kingdom</p>
              </div>
            ) : (
              <div className="mt-6 space-y-2">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {Object.entries(counts)
                    .filter(([, v]) => v > 0)
                    .map(([k, v]) => {
                      const card = cards.find((c) => c.key === k);
                      return (
                        <li key={k} className="flex items-center justify-between bg-[#1a003d]/60 p-3 rounded-md border border-purple-800/40">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-md bg-white/6 flex items-center justify-center">{card.icon}</div>
                            <div>
                              <div className="font-medium">{card.title}</div>
                              <div className="text-xs text-gray-300">{card.desc}</div>
                            </div>
                          </div>
                          <div className="text-xl font-bold">{v}</div>
                        </li>
                      );
                    })}
                </ul>
                <div className="text-right mt-4">
                  <p className="text-sm text-gray-300">Total properties</p>
                  <p className="text-2xl font-bold">{total}</p>
                </div>
              </div>
            )}
          </div>

          {/* CTA */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <button
              onClick={handleNext}
              disabled={total === 0}
              className={`px-6 py-3 rounded-lg font-semibold text-white transition transform ${
                total === 0 ? "bg-pink-900/40 cursor-not-allowed" : "bg-gradient-to-r from-pink-600 to-purple-600 hover:scale-[1.02] shadow-lg"
              }`}
            >
              Continue to Challenges
            </button>
            {total === 0 && <p className="text-yellow-300 text-sm">Add at least one property to continue</p>}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-6 bg-[#0d0020]/60 border-t border-purple-800/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="bg-white/10 hover:bg-white/20 px-5 py-2 rounded-lg text-gray-300">
            ← Previous
          </button>
          <div />
          <button onClick={() => navigate("/challenges")} className="bg-pink-600 hover:bg-pink-700 px-5 py-2 rounded-lg text-white hidden md:inline-block">
            Next →
          </button>
        </div>
      </footer>
    </div>
  );
}
