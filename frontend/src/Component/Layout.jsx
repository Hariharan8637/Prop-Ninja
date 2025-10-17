// src/components/Layout.jsx
import { NavLink, useLocation, Outlet, useNavigate } from "react-router-dom";
import logo from "../assets/looo.png";

const steps = [
  { path: "/entry", label: "Entry Point" },
  { path: "/welcome", label: "Welcome" },
  { path: "/territory", label: "Territory" },
  { path: "/expertise", label: "Expertise" },
  { path: "/portfolio", label: "Portfolio" },
  { path: "/challenges", label: "Challenges" },
  { path: "/security", label: "Security" },
  { path: "/kingdom", label: "Kingdom" },
];

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentIndex = steps.findIndex((s) => s.path === location.pathname);
  const progressPercent = ((currentIndex + 1) / steps.length) * 100;

  // 🧠 Allow navigation only to current or previous steps
  const handleStepClick = (i, path) => {
    if (i <= currentIndex) {
      navigate(path);
    } else {
      alert("🚫 Please complete previous steps before accessing this step.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0b24] to-[#b197fb] text-white flex flex-col">
      {/* 🧭 Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-4 sm:px-8 py-4 border-b border-gray-800 gap-4 sm:gap-0">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="PropNinja Logo"
            className="w-20 h-20 object-contain"
          />
          <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-pink-400">
            Kingdom Builder Journey
          </h1>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <span className="text-gray-300">
            Step {currentIndex + 1} of {steps.length}
          </span>
          <span className="border border-yellow-400 text-yellow-400 px-3 py-1 rounded-full font-medium flex items-center gap-1">
            👑 ProperNaut
          </span>
        </div>
      </header>

      {/* 📊 Progress Bar */}
      <div className="relative w-full px-2 sm:px-6 mt-4">
        <div className="h-2 bg-gray-700 rounded-full w-full">
          <div
            className="h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        {/* 👇 Step Navigation */}
        <div className="flex justify-between mt-4 gap-2 sm:gap-4 overflow-x-auto sm:overflow-x-auto pb-2 hide-scrollbar">
          {steps.map((step, i) => {
            const isActive = i === currentIndex;
            const isCompleted = i < currentIndex;
            const isLocked = i > currentIndex;

            return (
              <div
                key={step.path}
                className="text-center flex-none min-w-[60px] sm:min-w-[80px]"
              >
                {/* Disable future steps */}
                <button
                  onClick={() => handleStepClick(i, step.path)}
                  className="flex flex-col items-center text-[10px] sm:text-xs md:text-sm focus:outline-none"
                >
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full mb-1 sm:mb-2 font-semibold transition
                      ${
                        isActive
                          ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                          : isCompleted
                          ? "bg-green-600 text-white"
                          : "bg-gray-700 text-gray-400"
                      }
                      ${isLocked ? "cursor-not-allowed opacity-70" : "cursor-pointer"}
                    `}
                  >
                    {i + 1}
                  </div>
                  <span
                    className={`whitespace-nowrap ${
                      isActive
                        ? "text-pink-400 font-semibold"
                        : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 📌 Step Content */}
      <main className="p-4 sm:p-10 flex-1">
        <Outlet />
      </main>
    </div>
  );
}
