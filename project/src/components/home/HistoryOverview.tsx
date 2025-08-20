import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const HistoryOverview: React.FC = () => {
  const timelineEvents = [
    {
      year: "1947",
      title: "Partition of India",
      description: "Following the partition of British India, the princely state of Jammu and Kashmir faced uncertainty about its future."
    },
    {
      year: "1947-48",
      title: "First Indo-Pakistani War",
      description: "Conflict over Kashmir led to division, with Pakistan gaining control of western parts (now known as POK)."
    },
    {
      year: "1949",
      title: "UN Ceasefire",
      description: "UN-mediated ceasefire established the Line of Control (LoC), dividing Kashmir between India and Pakistan."
    },
    {
      year: "1963",
      title: "Trans-Karakoram Tract",
      description: "Pakistan ceded the Trans-Karakoram Tract of POK to China, further complicating territorial claims."
    },
    {
      year: "1972",
      title: "Simla Agreement",
      description: "Following the 1971 war, India and Pakistan signed the Simla Agreement, converting the ceasefire line to the Line of Control."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-serif text-blue-900 mb-4">Historical Timeline</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Key events in the history of Pakistan Occupied Kashmir that shaped its current status.
          </p>
        </div>
        
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-blue-200"></div>
          
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative">
                <div className={`md:flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline point */}
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-blue-600 border-4 border-blue-100"></div>
                  
                  {/* Content */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="bg-blue-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                      <span className="inline-block px-3 py-1 bg-blue-700 text-white text-sm font-medium rounded-full mb-2">
                        {event.year}
                      </span>
                      <h3 className="text-xl font-bold text-blue-900 mb-2">{event.title}</h3>
                      <p className="text-gray-600">{event.description}</p>
                    </div>
                  </div>
                  
                  {/* Spacer for alternate layout */}
                  <div className="hidden md:block md:w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-12">
          <Link 
            to="/history" 
            className="inline-flex items-center text-blue-700 hover:text-blue-900 font-medium transition-colors"
          >
            View Full Historical Timeline <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HistoryOverview;