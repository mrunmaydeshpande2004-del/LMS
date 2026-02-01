import React from 'react';
import { useNavigate } from 'react-router-dom';

// Fixed imports ↓↓↓
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";

function Placements() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-white">
      <Nav />

      <div className="pt-16 pb-20 px-5 md:px-10 lg:px-16 max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-10 text-center md:text-5xl">
          Placements Training
        </h1>

        {/* Big buttons grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
          <button
            onClick={() => navigate("/placements/leetcode")}
            className="rounded-md bg-blue-600 px-8 py-12 text-xl font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            LeetCode
          </button>

          <button
            onClick={() => navigate("/placements/dbms")}
            className="rounded-md bg-green-600 px-8 py-12 text-xl font-semibold text-white hover:bg-green-700 transition-colors"
          >
            DBMS
          </button>

          <button
            onClick={() => navigate("/placements/oops")}
            className="rounded-md bg-orange-600 px-8 py-12 text-xl font-semibold text-white hover:bg-orange-700 transition-colors"
          >
            OOPS
          </button>

          <button
            onClick={() => navigate("/placements/cns")}
            className="rounded-md bg-red-600 px-8 py-12 text-xl font-semibold text-white hover:bg-red-700 transition-colors"
          >
            CNS
          </button>

          <button
            onClick={() => navigate("/placements/projects")}
            className="rounded-md bg-purple-600 px-8 py-12 text-xl font-semibold text-white hover:bg-purple-700 transition-colors"
          >
            Projects
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Placements;