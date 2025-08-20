import React, { useState } from 'react';
import PageHeader from '../components/shared/PageHeader';
import { BookOpen, Calendar, User, Clock, Tag } from 'lucide-react';

const StoriesPage: React.FC = () => {
  const [expandedStory, setExpandedStory] = useState<number | null>(null);

  const stories = [
    {
      title: "Life Under Military Control",
      author: "Anonymous Resident",
      date: "March 20, 2024",
      readTime: "15 min read",
      category: "Personal Narratives",
      image: "https://images.pexels.com/photos/3063470/pexels-photo-3063470.jpeg",
      excerpt: "A firsthand account of living under strict military supervision and the impact on daily life.",
      content: [
        "Living under constant military surveillance has become a normal part of life in Pakistan Occupied Kashmir. Every aspect of our daily routine is monitored and controlled.",
        "The presence of military checkpoints throughout our cities and villages creates an atmosphere of constant tension. Simple tasks like visiting relatives in nearby villages require multiple security checks and permissions.",
        "Our youth face particular challenges. Many have been detained for peaceful protests or social media posts critical of the administration. The psychological impact of living under such conditions is profound.",
        "Economic development is severely restricted by military control. Local businesses must obtain numerous permits, and many sectors are directly controlled by military-affiliated organizations.",
        "Education has also suffered. Schools are frequently closed during military operations, and teachers must follow a strictly controlled curriculum that often conflicts with historical facts.",
        "Despite these challenges, our community remains resilient. We have developed informal support networks and continue to preserve our cultural identity through private gatherings and oral traditions.",
        "The international community needs to understand that beyond the political rhetoric, there are real human costs to the militarization of our region."
      ]
    },
    {
      title: "The Lost Generation of POK",
      author: "Dr. Fatima Khan",
      date: "March 15, 2024",
      readTime: "12 min read",
      category: "Social Impact",
      image: "https://images.pexels.com/photos/2882234/pexels-photo-2882234.jpeg",
      excerpt: "Examining the educational and economic challenges facing young people in POK.",
      content: [
        "The youth of Pakistan Occupied Kashmir face unprecedented challenges. Limited educational opportunities, restricted movement, and economic stagnation have created a generation struggling to find its place.",
        "Universities in POK are under strict control, with certain subjects and research areas being prohibited. Many talented students are forced to abandon their academic aspirations.",
        "Employment opportunities are scarce, with most positions controlled by military-affiliated organizations. Young professionals often face a choice between unemployment or leaving their homeland.",
        "The psychological impact is severe. Depression and anxiety rates among youth are significantly higher than in other regions, yet mental health services are limited and stigmatized.",
        "Political expression is heavily restricted. Young people who speak out about local issues face harassment, detention, and sometimes worse.",
        "Despite these challenges, youth organizations continue to work within the constraints to create positive change. Underground study circles, online communities, and informal skill-sharing networks have emerged.",
        "The international community must recognize that without intervention, an entire generation risks being lost to despair and disillusionment."
      ]
    },
    {
      title: "Environmental Destruction in POK",
      author: "Environmental Watch Group",
      date: "March 10, 2024",
      readTime: "10 min read",
      category: "Environmental Impact",
      image: "https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg",
      excerpt: "Documenting the systematic destruction of natural resources and environmental degradation.",
      content: [
        "The environmental situation in Pakistan Occupied Kashmir has reached a critical point. Unregulated military construction and resource extraction have caused severe damage to our fragile ecosystem.",
        "Ancient forests are being cleared at an alarming rate for military installations and roads. This deforestation has led to increased landslides and soil erosion, threatening local communities.",
        "Water resources are being diverted and polluted. Military bases and associated industries dump untreated waste into our rivers, affecting both wildlife and human health.",
        "Traditional agricultural practices have been disrupted by military land acquisition and environmental changes. Many farmers have been forced to abandon their lands.",
        "Climate change impacts are exacerbated by local environmental destruction. Glacial melting has accelerated, threatening water security for millions.",
        "Despite environmental protection laws existing on paper, military projects are exempt from environmental impact assessments and regulations.",
        "Local environmental activists face harassment and intimidation when trying to document or protest these issues."
      ]
    }
  ];

  return (
    <div>
      <PageHeader 
        title="Stories from POK"
        subtitle="Real accounts of life, struggle, and resilience in Pakistan Occupied Kashmir"
        backgroundImage="https://images.pexels.com/photos/3183132/pexels-photo-3183132.jpeg"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose max-w-none mb-16">
          <h2 className="text-3xl font-bold font-serif text-blue-900 flex items-center">
            <BookOpen className="mr-3 h-8 w-8 text-blue-700" />
            Voices from the Region
          </h2>
          <p className="text-lg text-gray-700">
            These stories provide firsthand accounts of life in Pakistan Occupied Kashmir, 
            documenting the challenges, struggles, and resilience of its people. Many contributors 
            have chosen to remain anonymous for security reasons.
          </p>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-6">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> These stories contain sensitive information about human rights issues 
              and military actions. Some details have been modified to protect the identity of contributors.
            </p>
          </div>
        </div>
        
        {stories.map((story, index) => (
          <div key={index} className={`mb-16 ${index % 2 === 0 ? '' : 'bg-blue-50 p-8 rounded-xl'}`}>
            <div className="md:flex items-start gap-8">
              <div className={`md:w-1/3 mb-6 md:mb-0 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                <div className="rounded-lg overflow-hidden shadow-md">
                  <img 
                    src={story.image} 
                    alt={story.title} 
                    className="w-full h-auto"
                  />
                </div>
              </div>
              
              <div className={`md:w-2/3 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="inline-flex items-center bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    <Tag className="mr-1 h-3 w-3" />
                    {story.category}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold font-serif text-blue-900 mb-3">{story.title}</h3>
                
                <div className="flex flex-wrap text-sm text-gray-600 mb-4 gap-4">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {story.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {story.date}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {story.readTime}
                  </div>
                </div>
                
                <p className="text-lg font-medium text-gray-700 mb-4">
                  {story.excerpt}
                </p>
                
                <div className="space-y-4 mb-6">
                  {expandedStory === index ? (
                    story.content.map((paragraph, idx) => (
                      <p key={idx} className="text-gray-600">
                        {paragraph}
                      </p>
                    ))
                  ) : (
                    story.content.slice(0, 2).map((paragraph, idx) => (
                      <p key={idx} className="text-gray-600">
                        {paragraph}
                      </p>
                    ))
                  )}
                </div>
                
                <button 
                  className="text-blue-700 hover:text-blue-900 font-medium flex items-center transition-colors"
                  onClick={() => setExpandedStory(expandedStory === index ? null : index)}
                >
                  {expandedStory === index ? 'Show Less' : 'Read Full Story'}
                  <svg 
                    className={`ml-2 h-5 w-5 transform transition-transform ${expandedStory === index ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
        
        <div className="mt-16 p-8 bg-blue-700 text-white rounded-xl">
          <h3 className="text-2xl font-bold font-serif mb-4">Share Your Story</h3>
          <p className="mb-6">
            If you have experienced life in Pakistan Occupied Kashmir and wish to share your story, 
            we welcome your contribution. Your identity can be protected if requested.
          </p>
          <button className="bg-white text-blue-700 hover:bg-blue-50 font-medium px-6 py-3 rounded-lg transition-colors">
            Submit Your Story
          </button>
        </div>
      </div>
    </div>
  );
};

export default StoriesPage;