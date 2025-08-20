import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart, ArrowRight } from 'lucide-react';

const StatisticsPreview: React.FC = () => {
  return (
    <section className="py-16 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex items-center space-y-8 md:space-y-0">
          <div className="md:w-1/2 md:pr-12">
            <h2 className="text-3xl font-bold font-serif mb-6 flex items-center">
              <BarChart className="mr-2 h-8 w-8 text-blue-700" />
              Data & Statistics
            </h2>
            <p className="text-gray-600 mb-6">
              Understanding Pakistan Occupied Kashmir requires a look at the data that shapes the region's demographics, economy, and development indicators.
            </p>
            <p className="text-gray-600 mb-6">
              Our comprehensive statistical analysis provides insights into population trends, economic activities, infrastructure development, and more. These data points help paint a clearer picture of the region's current state and challenges.
            </p>
            <Link 
              to="/statistics" 
              className="inline-flex items-center bg-blue-700 hover:bg-blue-800 text-white font-medium px-6 py-3 rounded-lg transition-all transform hover:scale-105"
            >
              Explore All Statistics <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          
          <div className="md:w-1/2">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-blue-900 mb-4">Population Distribution</h3>
              <div className="h-64 mb-4">
                <div className="w-full h-full flex items-end justify-around">
                  {['Azad Kashmir', 'Gilgit-Baltistan', 'Refugees', 'Other'].map((region, index) => {
                    const heights = ["h-4/5", "h-3/5", "h-2/5", "h-1/5"];
                    const colors = ["bg-blue-700", "bg-blue-500", "bg-blue-400", "bg-blue-300"];
                    
                    return (
                      <div key={index} className="flex flex-col items-center w-1/5">
                        <div className={`w-full ${heights[index]} ${colors[index]} rounded-t-md relative group`}>
                          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {index === 0 ? "4.05M" : index === 1 ? "1.8M" : index === 2 ? "1.2M" : "0.6M"}
                          </div>
                        </div>
                        <div className="mt-2 text-sm text-gray-600 text-center">{region}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="text-center text-sm text-gray-500">
                * Population data based on estimated figures from multiple sources
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatisticsPreview;