import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  const resources = {
    papers: [
      {
        title: "Impact of CPEC on POK Communities",
        url: "https://drive.google.com/file/sample/research-paper-1.pdf",
        author: "Dr. Sarah Ahmed",
        year: 2023
      },
      {
        title: "Healthcare Challenges in Remote POK Regions",
        url: "https://drive.google.com/file/sample/research-paper-2.pdf",
        author: "Dr. Mohammad Khan",
        year: 2023
      },
      {
        title: "Educational Development in Gilgit-Baltistan",
        url: "https://drive.google.com/file/sample/research-paper-3.pdf",
        author: "Prof. Amina Hussain",
        year: 2022
      }
    ],
    documents: [
      {
        title: "Karachi Agreement (1949)",
        url: "https://drive.google.com/file/sample/historical-doc-1.pdf",
        type: "Agreement"
      },
      {
        title: "UN Resolutions on Kashmir",
        url: "https://drive.google.com/file/sample/historical-doc-2.pdf",
        type: "Resolution"
      },
      {
        title: "Simla Agreement (1972)",
        url: "https://drive.google.com/file/sample/historical-doc-3.pdf",
        type: "Agreement"
      }
    ],
    photos: [
      {
        title: "Life Along LoC - 1990s",
        url: "https://images.pexels.com/photos/2832034/pexels-photo-2832034.jpeg",
        date: "1990-1999"
      },
      {
        title: "Refugee Camps - 1947",
        url: "https://images.pexels.com/photos/2882234/pexels-photo-2882234.jpeg",
        date: "1947"
      },
      {
        title: "Protests Against Military Rule",
        url: "https://images.pexels.com/photos/2990644/pexels-photo-2990644.jpeg",
        date: "2010"
      }
    ],
    videos: [
      {
        title: "Voices from POK: A Documentary",
        url: "https://www.youtube.com/watch?v=sample1",
        duration: "45:00"
      },
      {
        title: "The Forgotten People of Kashmir",
        url: "https://www.youtube.com/watch?v=sample2",
        duration: "32:15"
      },
      {
        title: "Military Operations in POK",
        url: "https://www.youtube.com/watch?v=sample3",
        duration: "28:45"
      }
    ],
    educational: [
      {
        title: "POK History Teaching Guide",
        url: "https://drive.google.com/file/sample/edu-1.pdf",
        level: "Secondary"
      },
      {
        title: "Cultural Heritage Workbook",
        url: "https://drive.google.com/file/sample/edu-2.pdf",
        level: "Primary"
      },
      {
        title: "Geographic Study Materials",
        url: "https://drive.google.com/file/sample/edu-3.pdf",
        level: "Higher Education"
      }
    ]
  };

  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div className="col-span-1">
            <h2 className="text-2xl font-serif font-bold mb-4">POK Archives</h2>
            <p className="text-gray-300 mb-4">
              Dedicated to preserving and sharing the history, culture, and stories of 
              Pakistan Occupied Kashmir.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/history" className="text-gray-300 hover:text-white transition-colors">History</Link></li>
              <li><Link to="/statistics" className="text-gray-300 hover:text-white transition-colors">Statistics</Link></li>
              <li><Link to="/stories" className="text-gray-300 hover:text-white transition-colors">Stories</Link></li>
              <li><Link to="/map" className="text-gray-300 hover:text-white transition-colors">Maps</Link></li>
              <li><Link to="/resources" className="text-gray-300 hover:text-white transition-colors">Resources</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => window.open(resources.papers[0].url, '_blank')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Research Papers
                </button>
              </li>
              <li>
                <button 
                  onClick={() => window.open(resources.documents[0].url, '_blank')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Historical Documents
                </button>
              </li>
              <li>
                <button 
                  onClick={() => window.open(resources.photos[0].url, '_blank')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Photo Gallery
                </button>
              </li>
              <li>
                <button 
                  onClick={() => window.open(resources.videos[0].url, '_blank')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Video Archives
                </button>
              </li>
              <li>
                <button 
                  onClick={() => window.open(resources.educational[0].url, '_blank')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Educational Materials
                </button>
              </li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <MapPin size={20} className="mr-2 mt-1 flex-shrink-0" />
                <span className="text-gray-300">Research Center, New Delhi, India</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-2 flex-shrink-0" />
                <span className="text-gray-300">+91 123 456 7890</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-2 flex-shrink-0" />
                <span className="text-gray-300">info@pokarchives.org</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © {new Date().getFullYear()} POK Archives. All rights reserved. The information presented 
            is for educational purposes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;