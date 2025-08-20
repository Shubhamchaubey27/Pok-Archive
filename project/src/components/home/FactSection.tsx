import React from 'react';
import { MapPin, Users, Clock, FileText } from 'lucide-react';

const FactSection: React.FC = () => {
  const facts = [
    {
      icon: <MapPin className="h-8 w-8 text-blue-700" />,
      title: "13,297 km²",
      description: "Total land area of Pakistan Occupied Kashmir, which is divided into different administrative units."
    },
    {
      icon: <Users className="h-8 w-8 text-blue-700" />,
      title: "4.5+ Million",
      description: "Estimated population as of recent data, with diverse ethnic and linguistic groups."
    },
    {
      icon: <Clock className="h-8 w-8 text-blue-700" />,
      title: "Since 1947",
      description: "The conflict and division of Kashmir began after the partition of India and continues to this day."
    },
    {
      icon: <FileText className="h-8 w-8 text-blue-700" />,
      title: "Disputed Territory",
      description: "The region remains at the center of territorial disputes between India and Pakistan."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-serif text-blue-900 mb-4">Key Facts About POK</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Essential information about Pakistan Occupied Kashmir and its current status.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facts.map((fact, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 p-3 bg-blue-50 rounded-full">
                  {fact.icon}
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">{fact.title}</h3>
                <p className="text-gray-600">{fact.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FactSection;