import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/looo.png"; // Replace with your logo path

export default function SplashScreen() {
  const navigate = useNavigate();
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false); // trigger fade out
    }, 1500); // fade after 1.5 seconds

    const redirectTimer = setTimeout(() => {
      navigate("/register"); // redirect after fade out
    }, 2500); // total 2.5 seconds

    return () => {
      clearTimeout(timer);
      clearTimeout(redirectTimer);
    };
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-[#0b0b24] to-[#1b0f3b] text-white">
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <img
              src={logo}
              alt="PropNinja Logo"
              className="w-32 h-32 mb-6"
            />
            <h1 className="text-4xl font-bold mb-2">PropNinja</h1>
            <p className="text-gray-300 text-lg">
              Building your property kingdom...
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
