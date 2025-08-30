// src/pages/NotFound.tsx
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white px-[2vw]">
      {/* Floating Background Shapes */}
      <motion.div
        className="absolute top-[5vh] left-[5vw] w-[12vw] h-[12vw] rounded-full bg-teal-500 opacity-20 blur-[3vw]"
        animate={{ y: [0, 4, 0], x: [0, 2, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[10vh] right-[10vw] w-[15vw] h-[15vw] rounded-full bg-cyan-500 opacity-20 blur-[3vw]"
        animate={{ y: [0, -5, 0], x: [0, -3, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/4 w-[8vw] h-[8vw] bg-purple-500 opacity-20 rotate-45 blur-[2vw]"
        animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
      />

      {/* Animated 404 Title */}
      <motion.h1
        className="relative text-[12vw] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500 drop-shadow-lg"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        404
        {/* Glowing behind text */}
        <motion.span
          className="absolute -inset-[3vw] bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full blur-[3vw] opacity-30"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 3 }}
        />
      </motion.h1>

      {/* Bouncing "Page Not Found" */}
      <motion.p
        className="mt-[3vh] text-[2vw] md:text-[2.5vw] font-semibold text-gray-300"
        initial={{ y: 5, opacity: 0 }}
        animate={{ y: [0, -1, 0], opacity: 1 }}
        transition={{ delay: 0.5, duration: 1, repeat: Infinity, repeatType: "reverse" }}
      >
        Page Not Found
      </motion.p>

      {/* Animated Circle Decoration */}
      <motion.div
        className="w-[12vw] h-[12vw] mt-[6vh] border-[0.4vw] border-teal-400 rounded-full"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: [1, 1.1, 1], opacity: 1 }}
        transition={{ delay: 0.8, duration: 2, repeat: Infinity }}
      />

      {/* Button with Hover + Pulse */}
      <motion.button
        onClick={() => navigate("/")}
        className="mt-[6vh] px-[3vw] py-[1.2vh] text-[1.2vw] font-bold rounded-[1vw] bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 transition-transform duration-300 shadow-xl"
        whileHover={{ scale: 1.1, rotate: 1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ y: 4, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        Go to Dashboard
      </motion.button>
    </div>
  );
};

export default NotFound;
