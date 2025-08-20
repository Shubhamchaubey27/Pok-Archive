import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Book, Video, Download, ArrowRight } from 'lucide-react';

const ResourcesSection: React.FC = () => {
  const resources = [
    {
      icon: <FileText className="h-10 w-10 text-blue-600" />,
      title: "Research Papers",
      description: "Academic research and analysis on the political, historical, and social aspects of POK.",
      count: 45
    },
    {
      icon: <Book className="h-10 w-10 text-green-600" />,
      title: "Historical Documents",
      description: "Archive of historical documents, treaties, and agreements related to the region.",
      count: 78
    },
    {
      icon: <Video className="h-10 w-10 text-red-600" />,
      title: "Video Archives",
      description: "Documentaries, interviews, and historical footage from the region.",
      count: 32
    },
    {
      icon: <Download className="h-10 w-10 text-purple-600" />,
      title: "Educational Materials",
      description: "Curriculum resources, presentations, and educational materials for students and educators.",
      count: 56
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-serif text-blue-900 mb-4">Educational Resources</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Access our comprehensive collection of resources for research, education, and reference.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {resources.map((resource, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:translate-y-[-5px]"
            >
              <div className="p-6">
                <div className="flex justify-center mb-4">
                  {resource.icon}
                </div>
                <h3 className="text-xl font-bold text-center text-gray-800 mb-2">{resource.title}</h3>
                <p className="text-gray-600 text-center mb-4">{resource.description}</p>
                <div className="flex justify-center">
                  <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                    {resource.count} items available
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link 
            to="/resources" 
            className="inline-flex items-center bg-blue-100 hover:bg-blue-200 text-blue-800 font-medium px-6 py-3 rounded-lg transition-all"
          >
            Browse All Resources <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;