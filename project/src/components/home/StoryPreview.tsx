import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';

const StoryPreview: React.FC = () => {
  const stories = [
    {
      title: "Life Across the Line of Control",
      excerpt: "First-hand accounts of families divided by the Line of Control and their struggles to maintain connections.",
      image: "https://images.pexels.com/photos/3063470/pexels-photo-3063470.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      category: "Personal Narratives"
    },
    {
      title: "Cultural Heritage of POK",
      excerpt: "Exploring the rich cultural traditions, languages, and arts that have survived despite political turmoil.",
      image: "https://images.pexels.com/photos/7147860/pexels-photo-7147860.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      category: "Cultural Heritage"
    },
    {
      title: "Development Challenges",
      excerpt: "Analysis of the economic and development challenges facing the region and its communities.",
      image: "https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      category: "Economic Analysis"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-serif text-blue-900 mb-4 flex items-center justify-center">
            <BookOpen className="mr-2 h-7 w-7 text-blue-700" />
            Stories from the Region
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Personal narratives and in-depth stories that reveal the human experience behind the statistics.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <div 
              key={index} 
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={story.image} 
                  alt={story.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-0 right-0 bg-blue-700 text-white px-3 py-1 text-xs font-medium">
                  {story.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-2">{story.title}</h3>
                <p className="text-gray-600 mb-4">{story.excerpt}</p>
                <Link 
                  to="/stories" 
                  className="inline-flex items-center text-blue-700 hover:text-blue-900 font-medium transition-colors"
                >
                  Read Full Story <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link 
            to="/stories" 
            className="inline-flex items-center bg-blue-700 hover:bg-blue-800 text-white font-medium px-6 py-3 rounded-lg transition-all transform hover:scale-105"
          >
            View All Stories <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StoryPreview;