import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

export default function ChooseMapPage() {
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [showStates, setShowStates] = useState(false);
  const [showDistricts, setShowDistricts] = useState(false);
  const [toastMessage, setToastMessage] = useState("");


  const API_URL = "http://127.0.0.1:5000"; // Node backend

  useEffect(() => {
    axios.get(`${API_URL}/api/states`).then((res) => setStates(res.data));
    axios.get(`${API_URL}/api/districts`).then((res) => setDistricts(res.data));
  }, []);

  // ✅ Toast helper
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(""), 3000); // Hide after 3 seconds
  };



const handleDownload = async (region, name) => {
  if (!name) {
    alert(`Please select a ${region === "india" ? "state" : "district"} first!`);
    return;
  }

  const cleanName = name.toLowerCase().replace(/\s+/g, "");
  const res = await axios.get(`${API_URL}/api/download/${region}/${cleanName}`);

  // Create a hidden link and trigger download
  const link = document.createElement("a");
  link.href = res.data.url;
  link.download = `${name}.jpg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast(`✅ ${name} Map Downloaded Successfully!`);

};

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#070025] via-[#100044] to-[#1a005c] text-white overflow-hidden px-4">
      {/* 💫 Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,150,0.1)_0%,transparent_70%)] pointer-events-none" />

      {/* ✨ Title */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-extrabold mb-6 text-center bg-gradient-to-r from-pink-500 via-purple-400 to-blue-500 bg-clip-text text-transparent drop-shadow-lg leading-[1.3] pb-2"
      >
        Choose Your Kingdom Map
      </motion.h1>

       {/* ✅ Toast Notification */}
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed top-8 bg-green-500 text-white px-6 py-3 rounded-xl shadow-xl font-semibold text-lg z-50"
        >
          {toastMessage}
        </motion.div>
      )}

      {/* 🗺️ Map Selection Cards */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: { staggerChildren: 0.4 },
          },
        }}
        className="flex flex-col md:flex-row items-center justify-center gap-10"
      >
        {/* 🌍 Global Map Card */}
        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(100,100,255,0.4)" }}
          className="bg-gradient-to-b from-[#1a003d] to-[#0e001f] border border-indigo-500/60 p-6 rounded-3xl shadow-2xl w-80 text-center backdrop-blur-md"
        >
          <h3 className="text-2xl font-bold mb-2 text-indigo-300">🗺️ India Map</h3>
          <p className="text-sm text-indigo-200 mb-5">
            Download maps of India and its states or territories.
          </p>

          {!showStates ? (
            <button
              onClick={() => setShowStates(true)}
              className="bg-gradient-to-r from-pink-500 to-blue-500 px-6 py-2 rounded-xl font-semibold hover:opacity-90 shadow-lg"
            >
              View States
            </button>
          ) : (
            <div className="flex flex-col items-center gap-3 mt-2">
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="bg-black/40 border border-indigo-400 rounded-xl p-2 text-white w-full text-center"
              >
                <option value="">Select a State / UT</option>
                {states.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button
                onClick={() => handleDownload("india", selectedState)}
                className="bg-gradient-to-r from-pink-500 to-blue-500 px-4 py-2 rounded-xl font-semibold hover:opacity-90 w-full"
              >
                Download
              </button>
              <button
                onClick={() => setShowStates(false)}
                className="border border-gray-500 px-4 py-2 rounded-xl text-sm text-gray-300 hover:bg-gray-100 hover:text-black"
              >
                Close
              </button>
            </div>
          )}
        </motion.div>

        {/* 🗺️ South India Map Card */}
        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,100,200,0.4)" }}
          className="bg-gradient-to-b from-[#1a003d] to-[#0e001f] border border-pink-500/60 p-6 rounded-3xl shadow-2xl w-80 text-center backdrop-blur-md"
        >
          <h3 className="text-2xl font-bold mb-2 text-pink-300">🗺️ South India Map</h3>
          <p className="text-sm text-pink-200 mb-5">
            Download maps of Tamil Nadu district-level maps.
          </p>

          {!showDistricts ? (
            <button
              onClick={() => setShowDistricts(true)}
              className="bg-gradient-to-r from-pink-500 to-blue-500 px-6 py-2 rounded-xl font-semibold hover:opacity-90 shadow-lg"
            >
              View Districts
            </button>
          ) : (
            <div className="flex flex-col items-center gap-3 mt-2">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="bg-black/40 border border-pink-400 rounded-xl p-2 text-white w-full text-center"
              >
                <option value="">Select a District</option>
                {districts.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <button
                onClick={() => handleDownload("tamilnadu", selectedDistrict)}
                className="bg-gradient-to-r from-pink-500 to-blue-500 px-4 py-2 rounded-xl font-semibold hover:opacity-90 w-full"
              >
                Download
              </button>
              <button
                onClick={() => setShowDistricts(false)}
                className="border border-gray-500 px-4 py-2 rounded-xl text-sm text-gray-300 hover:bg-gray-100 hover:text-black"
              >
                Close
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* 👑 Footer Glow */}
      <div className="absolute bottom-0 w-[400px] h-[400px] bg-pink-500/10 blur-[150px] rounded-full" />
    </div>
  );
}
