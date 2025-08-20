import React, { useEffect } from 'react';
import PageHeader from '../components/shared/PageHeader';
import { MapPin, Map as MapIcon, Info, Globe } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapPage: React.FC = () => {
  const keyLocations = [
    {
      name: "Muzaffarabad",
      coordinates: [34.37, 73.47],
      description: "Capital city of Azad Kashmir",
      type: "capital"
    },
    {
      name: "Gilgit",
      coordinates: [35.92, 74.31],
      description: "Administrative center of Gilgit-Baltistan",
      type: "capital"
    },
    {
      name: "Skardu",
      coordinates: [35.30, 75.63],
      description: "Major city in Gilgit-Baltistan",
      type: "city"
    },
    {
      name: "Neelum Valley",
      coordinates: [34.58, 73.91],
      description: "Scenic valley near LoC",
      type: "landmark"
    }
  ];

  const mapFeatures = [
    {
      title: "Administrative Divisions",
      description: "Pakistan Occupied Kashmir consists of two administrative regions: Azad Jammu and Kashmir (AJK) and Gilgit-Baltistan.",
      icon: <MapPin className="h-10 w-10 text-blue-700" />
    },
    {
      title: "Geographic Features",
      description: "The region is dominated by mountainous terrain, including parts of the Himalayan, Karakoram, and Hindu Kush ranges.",
      icon: <MapIcon className="h-10 w-10 text-green-700" />
    },
    {
      title: "Historical Context",
      description: "Maps showing the historical changes in territorial control and boundaries since 1947.",
      icon: <Info className="h-10 w-10 text-amber-700" />
    },
    {
      title: "Strategic Importance",
      description: "Visual representation of the region's strategic significance at the crossroads of South and Central Asia.",
      icon: <Globe className="h-10 w-10 text-purple-700" />
    }
  ];

  return (
    <div>
      <PageHeader 
        title="Interactive Maps & Geography"
        subtitle="Explore the geographic and territorial aspects of Pakistan Occupied Kashmir"
        backgroundImage="https://images.pexels.com/photos/2693212/pexels-photo-2693212.jpeg"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Interactive Map */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold font-serif text-blue-900 mb-8">Interactive Map of POK</h3>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="h-[600px] rounded-lg overflow-hidden">
              <MapContainer 
                center={[35.0, 74.0]} 
                zoom={7} 
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                {keyLocations.map((location, index) => (
                  <Marker 
                    key={index}
                    position={location.coordinates as [number, number]}
                  >
                    <Popup>
                      <div>
                        <h4 className="font-bold">{location.name}</h4>
                        <p>{location.description}</p>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        </section>

        <div className="prose max-w-none mb-16">
          <h2 className="text-3xl font-bold font-serif text-blue-900">Understanding the Geography</h2>
          <p className="text-lg text-gray-700">
            Pakistan Occupied Kashmir encompasses a diverse geographical area with mountainous terrain, valleys, 
            rivers, and glaciers. The region's geography has shaped its history, culture, and strategic importance.
          </p>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-6">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> Maps of disputed territories can vary based on the source. The information presented 
              here is for educational purposes and does not represent a political position on territorial claims.
            </p>
          </div>
        </div>
        
        {/* Map Features Section */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold font-serif text-blue-900 mb-8">Map Features</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mapFeatures.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center"
              >
                <div className="mb-4">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
        
        {/* Administrative Divisions Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Administrative Divisions</h4>
              <p className="text-gray-700 mb-4">
                Pakistan Occupied Kashmir is divided into two main administrative regions:
              </p>
              <ul className="space-y-4">
                <li className="flex">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                    <span className="text-blue-800 font-bold">1</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Azad Jammu and Kashmir (AJK)</h5>
                    <p className="text-gray-600">Area: 13,297 km² | Population: ~4.5 million</p>
                    <p className="text-gray-600">Capital: Muzaffarabad | Districts: 10</p>
                  </div>
                </li>
                <li className="flex">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                    <span className="text-blue-800 font-bold">2</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Gilgit-Baltistan (GB)</h5>
                    <p className="text-gray-600">Area: 72,971 km² | Population: ~2 million</p>
                    <p className="text-gray-600">Capital: Gilgit | Districts: 14</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Geographical Features</h4>
              <ul className="space-y-4">
                <li className="flex">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center mr-3">
                    <span className="text-green-800 font-bold">A</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Mountain Ranges</h5>
                    <p className="text-gray-600">The region includes parts of the Karakoram, Himalayan, and Hindu Kush ranges, with several peaks over 7,000 meters.</p>
                  </div>
                </li>
                <li className="flex">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center mr-3">
                    <span className="text-green-800 font-bold">B</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Rivers</h5>
                    <p className="text-gray-600">Major rivers include the Indus, Jhelum, Neelum, Shyok, and Hunza, which form vital water resources.</p>
                  </div>
                </li>
                <li className="flex">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center mr-3">
                    <span className="text-green-800 font-bold">C</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Glaciers</h5>
                    <p className="text-gray-600">Contains some of the world's largest glaciers outside the polar regions, including the Siachen and Baltoro glaciers.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MapPage;