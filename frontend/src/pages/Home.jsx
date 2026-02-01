import React from 'react';
import Nav from '../components/Nav';
import { SiViaplay } from "react-icons/si";
import { FaRobot } from "react-icons/fa";
import { MdWork } from "react-icons/md"; // Simple icon for placements
import ai from '../assets/ai.png';
import ai1 from '../assets/SearchAi.png';
import Logos from '../components/Logos';
import ExploreCourses from '../components/ExploreCourses';
import Cardspage from '../components/Cardspage';
import About from '../components/About';
import ReviewPage from '../components/ReviewPage';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-white">
      <Nav />

      {/* Hero - very clean */}
      <div className="pt-16 pb-20 px-5 md:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl leading-tight">
            Grow Your Skills
          </h1>
          <h1 className="text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl leading-tight mt-1">
            Advance Your Career
          </h1>

          {/* Buttons - left aligned, simple */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-5">
            <button
              onClick={() => navigate("/allcourses")}
              className="flex items-center justify-center gap-2 rounded-md border border-gray-300 bg-white px-7 py-3.5 text-base font-medium text-gray-800 hover:bg-gray-50 hover:border-gray-400 transition-colors min-w-[220px]"
            >
              View All Courses
              <SiViaplay className="h-5 w-5" />
            </button>

            <button
              onClick={() => navigate("/searchwithai")}
              className="flex items-center justify-center gap-2.5 rounded-md bg-indigo-600 px-7 py-3.5 text-base font-medium text-white hover:bg-indigo-700 transition-colors min-w-[220px]"
            >
              Search with AI
              <img
                src={ai}
                alt="AI"
                className="h-6 w-6 rounded-full"
              />
            </button>

            <button
              onClick={() => navigate("/aichatbot")}
              className="flex items-center justify-center gap-2.5 rounded-md bg-emerald-600 px-7 py-3.5 text-base font-medium text-white hover:bg-emerald-700 transition-colors min-w-[220px]"
            >
              AI Chatbot
              <FaRobot className="h-5 w-5" />
            </button>

            {/* New Placements button - next to AI Chatbot */}
            <button
              onClick={() => navigate("/placements")}
              className="flex items-center justify-center gap-2.5 rounded-md bg-purple-600 px-7 py-3.5 text-base font-medium text-white hover:bg-purple-700 transition-colors min-w-[220px]"
            >
              Placements Training
              <MdWork className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Rest of sections with natural spacing */}
      <div className="bg-white">
        <Logos />
        <ExploreCourses />
        <Cardspage />
        <About />
        <ReviewPage />
        <Footer />
      </div>
    </div>
  );
}

export default Home;