import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.pexels.com/photos/691034/pexels-photo-691034.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')", 
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/70"></div>
      </div>
      
      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif mb-6 leading-tight">
            Understanding <span className="text-yellow-400">Pakistan Occupied Kashmir</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mb-8 text-gray-100">
            Explore the comprehensive history, statistics, and stories of a region with a complex past and present.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/history" className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-medium px-6 py-3 rounded-lg flex items-center transition-all transform hover:scale-105">
              Explore History <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link to="/map" className="bg-transparent hover:bg-white/10 border-2 border-white text-white font-medium px-6 py-3 rounded-lg flex items-center transition-all">
              View Maps <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white animate-bounce">
        <span className="text-sm mb-2">Scroll to explore</span>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;