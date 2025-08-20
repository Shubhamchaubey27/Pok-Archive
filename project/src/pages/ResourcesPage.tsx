import React from 'react';
import PageHeader from '../components/shared/PageHeader';
import { FileText, Book, Video, Download, Search, Filter, BookOpen, Film, BarChart, Globe } from 'lucide-react';

const ResourcesPage: React.FC = () => {
  const categories = [
    {
      name: "Research Papers",
      icon: <FileText className="h-5 w-5 text-blue-700" />,
      count: 45
    },
    {
      name: "Historical Documents",
      icon: <Book className="h-5 w-5 text-green-700" />,
      count: 78
    },
    {
      name: "Video Archives",
      icon: <Video className="h-5 w-5 text-red-700" />,
      count: 32
    },
    {
      name: "Educational Materials",
      icon: <Download className="h-5 w-5 text-purple-700" />,
      count: 56
    }
  ];

  const featuredResources = [
    {
      title: "The Evolution of Governance in POK: 1947-Present",
      type: "Research Paper",
      author: "Dr. Samina Ahmed",
      year: "2023",
      description: "A comprehensive analysis of administrative changes in Pakistan Occupied Kashmir since partition.",
      icon: <FileText className="h-10 w-10 text-blue-600" />
    },
    {
      title: "Cultural Heritage of Gilgit-Baltistan",
      type: "Book",
      author: "Prof. Ali Khan",
      year: "2021",
      description: "Explores the unique cultural traditions, languages, and artistic expressions of the Gilgit-Baltistan region.",
      icon: <BookOpen className="h-10 w-10 text-green-600" />
    },
    {
      title: "Life Along the Line of Control",
      type: "Documentary",
      author: "Fatima Bhutto",
      year: "2020",
      description: "A documentary film examining the daily lives of communities living near the LoC and the impact of ongoing tensions.",
      icon: <Film className="h-10 w-10 text-red-600" />
    },
    {
      title: "Economic Indicators of POK: 2000-2020",
      type: "Data Report",
      author: "Development Research Institute",
      year: "2021",
      description: "Statistical analysis of economic trends in POK over two decades, with visualizations and comparative data.",
      icon: <BarChart className="h-10 w-10 text-purple-600" />
    },
    {
      title: "Water Resources of the Karakoram Region",
      type: "Research Paper",
      author: "Dr. Hassan Abbas",
      year: "2022",
      description: "Analysis of glacial melt, river systems, and water management challenges in the Karakoram mountains.",
      icon: <FileText className="h-10 w-10 text-blue-600" />
    },
    {
      title: "Geopolitical Significance of POK",
      type: "Interactive Map",
      author: "Strategic Studies Institute",
      year: "2023",
      description: "Interactive mapping resource showing the strategic importance of POK in regional politics and security.",
      icon: <Globe className="h-10 w-10 text-amber-600" />
    }
  ];

  const recentResources = [
    {
      title: "Traditional Music of Kashmir: Preservation Efforts",
      type: "Audio Archive",
      date: "March 15, 2024"
    },
    {
      title: "Educational Outcomes in POK: A Comparative Study",
      type: "Research Paper",
      date: "March 2, 2024"
    },
    {
      title: "Climate Change Impacts on High-Altitude Communities",
      type: "Research Paper",
      date: "February 28, 2024"
    },
    {
      title: "Oral Histories from Divided Families",
      type: "Interview Collection",
      date: "February 15, 2024"
    },
    {
      title: "Historical Maps of Kashmir: 1846-1947",
      type: "Digital Archive",
      date: "January 30, 2024"
    }
  ];

  return (
    <div>
      <PageHeader 
        title="Educational Resources"
        subtitle="Access our comprehensive collection of materials for research, education, and reference"
        backgroundImage="https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose max-w-none mb-12">
          <h2 className="text-3xl font-bold font-serif text-blue-900">Resource Library</h2>
          <p className="text-lg text-gray-700">
            Our collection includes academic papers, historical documents, multimedia resources, and educational 
            materials about Pakistan Occupied Kashmir. These resources are provided for educational purposes 
            and to support research and understanding of the region.
          </p>
        </div>
        
        {/* Search & Filter Section */}
        <section className="mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="md:flex items-center justify-between space-y-4 md:space-y-0">
              <div className="relative md:w-2/3">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="text" 
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Search resources by keyword, author, or topic"
                />
              </div>
              
              <div className="flex space-x-4">
                <div className="relative">
                  <select className="block appearance-none w-full bg-white border border-gray-300 hover:border-gray-400 px-4 py-2 pr-8 rounded-md leading-tight focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                    <option>All Types</option>
                    <option>Research Papers</option>
                    <option>Books & Documents</option>
                    <option>Videos & Multimedia</option>
                    <option>Educational Materials</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                    </svg>
                  </div>
                </div>
                
                <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Categories Section */}
        <section className="mb-12">
          <h3 className="text-2xl font-bold font-serif text-blue-900 mb-6">Browse by Category</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div 
                key={index} 
                className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:translate-y-[-5px] cursor-pointer"
              >
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    {category.icon}
                    <h4 className="text-xl font-bold text-gray-800">{category.name}</h4>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">{category.count} items available</span>
                    <button className="text-blue-700 hover:text-blue-900">
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Featured Resources Section */}
        <section className="mb-12">
          <h3 className="text-2xl font-bold font-serif text-blue-900 mb-6">Featured Resources</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredResources.map((resource, index) => (
              <div 
                key={index} 
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex justify-center mb-4">
                    {resource.icon}
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between items-start">
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        {resource.type}
                      </span>
                      <span className="text-sm text-gray-500">{resource.year}</span>
                    </div>
                    <h4 className="mt-2 text-lg font-bold text-blue-900 leading-tight">{resource.title}</h4>
                    <p className="mt-1 text-sm text-gray-600">By {resource.author}</p>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{resource.description}</p>
                  <div className="flex justify-between items-center">
                    <button className="text-blue-700 hover:text-blue-900 text-sm font-medium">
                      View Resource
                    </button>
                    <button className="text-gray-500 hover:text-gray-700">
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Two Column Layout for Recently Added and Request Resources */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <section>
              <h3 className="text-2xl font-bold font-serif text-blue-900 mb-6">Recently Added</h3>
              
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <ul className="divide-y divide-gray-200">
                  {recentResources.map((resource, index) => (
                    <li key={index} className="p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                      <div className="flex justify-between">
                        <div>
                          <h4 className="font-medium text-blue-900">{resource.title}</h4>
                          <p className="text-sm text-gray-600">{resource.type}</p>
                        </div>
                        <div className="text-sm text-gray-500">
                          {resource.date}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="bg-gray-50 px-4 py-3 text-center">
                  <button className="text-blue-700 hover:text-blue-900 font-medium text-sm">
                    View All Recent Additions
                  </button>
                </div>
              </div>
            </section>
          </div>
          
          <div>
            <section>
              <h3 className="text-2xl font-bold font-serif text-blue-900 mb-6">Request Resources</h3>
              
              <div className="bg-white rounded-lg shadow-md p-6">
                <p className="text-gray-600 mb-4">
                  Can't find what you're looking for? Submit a resource request and our team will try to assist you.
                </p>
                <form>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="resource-type" className="block text-sm font-medium text-gray-700 mb-1">
                        Resource Type
                      </label>
                      <select 
                        id="resource-type"
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      >
                        <option>Select a type</option>
                        <option>Research Paper</option>
                        <option>Historical Document</option>
                        <option>Map/Geographic Data</option>
                        <option>Media (Photo/Video)</option>
                        <option>Other</option>
                      </select>
                    </div>
                    
                    <div>
                      <label htmlFor="resource-description" className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                      </label>
                      <textarea 
                        id="resource-description"
                        rows={3}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="Describe what you're looking for..."
                      ></textarea>
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Your Email
                      </label>
                      <input 
                        type="email"
                        id="email"
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="email@example.com"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full bg-blue-700 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded-md transition-colors"
                    >
                      Submit Request
                    </button>
                  </div>
                </form>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourcesPage;