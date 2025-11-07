// src/components/Home.js
import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative bg-gradient-to-br from-indigo-900 via-purple-700 to-pink-500 text-white">
      {/* Optional overlay for effect */}
      <div className="absolute inset-0 bg-black opacity-30"></div>

      <div className="relative z-10 w-full max-w-2xl px-6 py-12 text-center space-y-12">
        <h1 className="text-6xl md:text-7xl font-extrabold drop-shadow-xl">
          Excuse‑o‑Matic
        </h1>

        <div className="space-y-8 w-full md:w-96 mx-auto">
          <button
            onClick={() => navigate("/add")}
            className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-white py-5 md:py-6 rounded-xl text-2xl md:text-3xl font-bold shadow-lg transition-transform transform hover:scale-105"
          >
            Add Excuse
          </button>

          <button
            onClick={() => navigate("/view")}
            className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-white py-5 md:py-6 rounded-xl text-2xl md:text-3xl font-bold shadow-lg transition-transform transform hover:scale-105"
          >
            View Excuses
          </button>

          <button
            onClick={() => navigate("/random")}
            className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-white py-5 md:py-6 rounded-xl text-2xl md:text-3xl font-bold shadow-lg transition-transform transform hover:scale-105"
          >
            Random Excuse
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
