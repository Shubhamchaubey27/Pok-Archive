import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';

const MapPreview: React.FC = () => {
  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex items-center space-y-8 md:space-y-0">
          <div className="md:w-1/2 md:pr-12">
            <h2 className="text-3xl font-bold font-serif mb-6 flex items-center">
              <MapPin className="mr-2 h-8 w-8 text-yellow-400" />
              Geographic Insights
            </h2>
            <p className="text-gray-300 mb-6">
              Pakistan Occupied Kashmir consists of two administrative regions: Azad Jammu and Kashmir (AJK) and Gilgit-Baltistan (formerly Northern Areas). The region is bordered by the Xinjiang Autonomous Region of China to the north, Afghanistan's Wakhan Corridor to the northwest, and Indian-administered Jammu and Kashmir to the east.
            </p>
            <p className="text-gray-300 mb-6">
              The region's geography is dominated by the western Himalayas, with rugged terrain, deep valleys, and some of the world's highest mountains. The Karakoram, Himalayan, and Hindu Kush mountain ranges converge in this area, creating diverse ecological zones.
            </p>
            <Link 
              to="/map" 
              className="inline-flex items-center bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-medium px-6 py-3 rounded-lg transition-all transform hover:scale-105"
            >
              Explore Interactive Maps <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          
          <div className="md:w-1/2">
            <div className="relative rounded-lg overflow-hidden shadow-xl transform transition-transform hover:scale-105">
              <img 
                src="https://images.pexels.com/photos/6452457/pexels-photo-6452457.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Map of Pakistan Occupied Kashmir" 
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">Strategic Location</h3>
                  <p className="text-gray-200">
                    The region lies at the crossroads of South and Central Asia, making it geopolitically significant.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapPreview;