import React from 'react';
import PageHeader from '../components/shared/PageHeader';
import { BarChart2, PieChart, LineChart, Map } from 'lucide-react';

const StatisticsPage: React.FC = () => {
  return (
    <div>
      <PageHeader 
        title="Statistics & Data"
        subtitle="Comprehensive statistical information and data visualizations about Pakistan Occupied Kashmir"
        backgroundImage="https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose max-w-none mb-12">
          <h2 className="text-3xl font-bold font-serif text-blue-900">Data-Driven Insights</h2>
          <p className="text-lg text-gray-700">
            Understanding Pakistan Occupied Kashmir requires looking beyond the political narratives to examine the 
            demographic, economic, and social realities of the region. The following statistical information provides 
            a quantitative perspective on various aspects of POK.
          </p>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-6">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> Statistical data on POK can vary significantly between sources due to limited access 
              for independent researchers and differences in methodology. The information presented here is compiled from 
              multiple sources and represents approximate figures for educational purposes.
            </p>
          </div>
        </div>
        
        {/* Demographics Section */}
        <section className="mb-16">
          <div className="flex items-center mb-6">
            <PieChart className="h-8 w-8 text-blue-700 mr-3" />
            <h3 className="text-2xl font-bold font-serif text-blue-900">Demographics</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Population Distribution</h4>
              <div className="h-64 mb-4">
                <div className="w-full h-full flex items-end justify-around">
                  {[
                    { name: 'Muzaffarabad', value: 'h-4/5', percent: '25%', color: 'bg-blue-700' },
                    { name: 'Mirpur', value: 'h-3/5', percent: '18%', color: 'bg-blue-600' },
                    { name: 'Gilgit', value: 'h-2/5', percent: '12%', color: 'bg-blue-500' },
                    { name: 'Skardu', value: 'h-3/5', percent: '15%', color: 'bg-blue-400' },
                    { name: 'Others', value: 'h-2/3', percent: '30%', color: 'bg-blue-300' }
                  ].map((item, index) => (
                    <div key={index} className="flex flex-col items-center w-1/6">
                      <div className={`w-full ${item.value} ${item.color} rounded-t-md relative group`}>
                        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {item.percent}
                        </div>
                      </div>
                      <div className="mt-2 text-sm text-gray-600 text-center">{item.name}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-center text-sm text-gray-500">
                Population distribution by major districts (estimated)
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Ethnic Composition</h4>
              <div className="relative h-64 mb-4">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full border-8 border-gray-100 relative">
                    {[
                      { color: 'bg-blue-700', percent: 40, start: 0, end: 40 },
                      { color: 'bg-blue-500', percent: 20, start: 40, end: 60 },
                      { color: 'bg-blue-400', percent: 15, start: 60, end: 75 },
                      { color: 'bg-blue-300', percent: 15, start: 75, end: 90 },
                      { color: 'bg-blue-200', percent: 10, start: 90, end: 100 }
                    ].map((segment, index) => (
                      <div 
                        key={index}
                        className={`absolute inset-0 ${segment.color}`}
                        style={{
                          clipPath: `polygon(50% 50%, ${50 - 50 * Math.cos(segment.start * 3.6 * Math.PI / 180)}% ${50 - 50 * Math.sin(segment.start * 3.6 * Math.PI / 180)}%, ${50 - 50 * Math.cos(segment.end * 3.6 * Math.PI / 180)}% ${50 - 50 * Math.sin(segment.end * 3.6 * Math.PI / 180)}%)`
                        }}
                      ></div>
                    ))}
                  </div>
                </div>
                <div className="absolute bottom-0 w-full">
                  <div className="flex flex-wrap justify-center gap-4">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-blue-700 mr-2"></div>
                      <span className="text-sm">Kashmiri (40%)</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-blue-500 mr-2"></div>
                      <span className="text-sm">Gilgiti (20%)</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-blue-400 mr-2"></div>
                      <span className="text-sm">Pahari (15%)</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-blue-300 mr-2"></div>
                      <span className="text-sm">Balti (15%)</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-blue-200 mr-2"></div>
                      <span className="text-sm">Others (10%)</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center text-sm text-gray-500">
                Ethnic composition of Pakistan Occupied Kashmir (estimated)
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Population Growth</h4>
              <div className="flex flex-col items-center">
                <div className="text-5xl font-bold text-blue-700">1.8%</div>
                <div className="text-gray-600 mt-2">Annual growth rate</div>
              </div>
              <div className="mt-4 h-16 flex items-end">
                {[1.2, 1.5, 1.6, 1.8, 1.9].map((rate, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div 
                      className="w-full bg-blue-600" 
                      style={{ height: `${rate/2*100}%`, opacity: 0.5 + (index * 0.1) }}
                    ></div>
                    <div className="text-xs mt-1">{2000 + (index * 5)}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Age Distribution</h4>
              <div className="flex justify-around items-center h-48">
                <div className="flex flex-col items-center">
                  <div className="h-36 w-20 bg-blue-700 rounded-t-lg flex items-center justify-center text-white font-bold">
                    35%
                  </div>
                  <div className="mt-2 text-sm text-gray-600">0-14</div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="h-28 w-20 bg-blue-600 rounded-t-lg flex items-center justify-center text-white font-bold">
                    26%
                  </div>
                  <div className="mt-2 text-sm text-gray-600">15-29</div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="h-24 w-20 bg-blue-500 rounded-t-lg flex items-center justify-center text-white font-bold">
                    22%
                  </div>
                  <div className="mt-2 text-sm text-gray-600">30-44</div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="h-16 w-20 bg-blue-400 rounded-t-lg flex items-center justify-center text-white font-bold">
                    12%
                  </div>
                  <div className="mt-2 text-sm text-gray-600">45-59</div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="h-8 w-20 bg-blue-300 rounded-t-lg flex items-center justify-center text-white font-bold">
                    5%
                  </div>
                  <div className="mt-2 text-sm text-gray-600">60+</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Literacy Rate</h4>
              <div className="relative pt-1">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold inline-block text-blue-600">
                      Overall
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-semibold inline-block text-blue-600">
                      64%
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
                  <div style={{ width: "64%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-600"></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold inline-block text-blue-600">
                      Male
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-semibold inline-block text-blue-600">
                      76%
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
                  <div style={{ width: "76%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-600"></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold inline-block text-blue-600">
                      Female
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-semibold inline-block text-blue-600">
                      52%
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
                  <div style={{ width: "52%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-600"></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold inline-block text-blue-600">
                      Urban
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-semibold inline-block text-blue-600">
                      72%
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
                  <div style={{ width: "72%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-600"></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold inline-block text-blue-600">
                      Rural
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-semibold inline-block text-blue-600">
                      58%
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
                  <div style={{ width: "58%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-600"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Economic Indicators Section */}
        <section className="mb-16">
          <div className="flex items-center mb-6">
            <BarChart2 className="h-8 w-8 text-blue-700 mr-3" />
            <h3 className="text-2xl font-bold font-serif text-blue-900">Economic Indicators</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Economic Sectors</h4>
              <div className="h-64 mb-4">
                <div className="flex flex-col h-full">
                  <div className="flex-1 flex items-center">
                    <div className="w-full bg-green-600 h-2/5 relative group">
                      <div className="absolute inset-y-0 left-4 flex items-center text-white font-medium">
                        Agriculture (40%)
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 flex items-center">
                    <div className="w-full bg-blue-600 h-1/4 relative group">
                      <div className="absolute inset-y-0 left-4 flex items-center text-white font-medium">
                        Services (25%)
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 flex items-center">
                    <div className="w-full bg-yellow-600 h-1/5 relative group">
                      <div className="absolute inset-y-0 left-4 flex items-center text-white font-medium">
                        Tourism (20%)
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 flex items-center">
                    <div className="w-full bg-purple-600 h-1/6 relative group">
                      <div className="absolute inset-y-0 left-4 flex items-center text-white font-medium">
                        Manufacturing (15%)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center text-sm text-gray-500">
                Contribution to local economy by sector (estimated)
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Development Indicators</h4>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Access to Clean Water</span>
                    <span className="text-sm font-medium text-gray-700">62%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '62%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Electricity Coverage</span>
                    <span className="text-sm font-medium text-gray-700">78%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Healthcare Access</span>
                    <span className="text-sm font-medium text-gray-700">54%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '54%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Internet Penetration</span>
                    <span className="text-sm font-medium text-gray-700">45%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Road Infrastructure</span>
                    <span className="text-sm font-medium text-gray-700">58%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '58%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Per Capita Income</h4>
              <div className="flex justify-center">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-700">$1,350</div>
                  <div className="text-gray-600 mt-2">Estimated annual per capita income</div>
                  <div className="mt-4 text-sm text-gray-500">(Approximately 60% of Pakistan's national average)</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Unemployment</h4>
              <div className="h-40 flex items-center justify-center">
                <div className="relative w-40 h-40">
                  <svg viewBox="0 0 36 36" className="w-full h-full">
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="3"
                    />
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="3"
                      strokeDasharray="100, 100"
                      strokeDashoffset="75"
                    />
                  </svg>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                    <div className="text-3xl font-bold text-blue-700">25%</div>
                    <div className="text-sm text-gray-600">Overall rate</div>
                  </div>
                </div>
              </div>
              <div className="mt-2 text-center text-sm text-gray-500">
                Youth unemployment rate: 35%
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Foreign Remittances</h4>
              <div className="flex flex-col items-center">
                <div className="text-3xl font-bold text-blue-700">$850M</div>
                <div className="text-gray-600 mt-2">Annual remittances (estimated)</div>
              </div>
              <div className="mt-4 h-16 flex items-end">
                {[600, 680, 750, 800, 850].map((amount, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div 
                      className="w-full bg-green-600" 
                      style={{ height: `${amount/850*100}%`, opacity: 0.5 + (index * 0.1) }}
                    ></div>
                    <div className="text-xs mt-1">{2019 + index}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        
        {/* Infrastructure Section */}
        <section className="mb-16">
          <div className="flex items-center mb-6">
            <Map className="h-8 w-8 text-blue-700 mr-3" />
            <h3 className="text-2xl font-bold font-serif text-blue-900">Infrastructure & Development</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Road Network</h4>
              <div className="h-64 mb-4 flex items-center justify-center">
                <div>
                  <div className="flex items-center mb-4">
                    <div className="w-24 h-4 bg-blue-700"></div>
                    <div className="ml-4">
                      <div className="font-bold">2,500 km</div>
                      <div className="text-sm text-gray-600">Paved roads</div>
                    </div>
                  </div>
                  <div className="flex items-center mb-4">
                    <div className="w-48 h-4 bg-blue-500"></div>
                    <div className="ml-4">
                      <div className="font-bold">5,200 km</div>
                      <div className="text-sm text-gray-600">Unpaved roads</div>
                    </div>
                  </div>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-4 bg-blue-300"></div>
                    <div className="ml-4">
                      <div className="font-bold">1,200 km</div>
                      <div className="text-sm text-gray-600">Under construction</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-6 h-4 bg-blue-900"></div>
                    <div className="ml-4">
                      <div className="font-bold">600 km</div>
                      <div className="text-sm text-gray-600">CPEC-related</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Education Facilities</h4>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">Primary Schools</span>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">2,450</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">Secondary Schools</span>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">980</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '55%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">Colleges</span>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">125</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">Universities</span>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">8</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">Vocational Training Centers</span>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">45</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Healthcare Facilities</h4>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Hospitals</span>
                  <span className="font-bold">48</span>
                </div>
                <div className="flex justify-between">
                  <span>Clinics</span>
                  <span className="font-bold">315</span>
                </div>
                <div className="flex justify-between">
                  <span>Basic Health Units</span>
                  <span className="font-bold">620</span>
                </div>
                <div className="flex justify-between">
                  <span>Doctors per 10,000 people</span>
                  <span className="font-bold">6.2</span>
                </div>
                <div className="flex justify-between">
                  <span>Hospital beds per 10,000</span>
                  <span className="font-bold">8.5</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Energy Infrastructure</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Hydroelectric</span>
                    <span className="text-sm font-medium text-gray-700">72%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '72%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Thermal</span>
                    <span className="text-sm font-medium text-gray-700">18%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: '18%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Solar</span>
                    <span className="text-sm font-medium text-gray-700">6%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '6%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Other</span>
                    <span className="text-sm font-medium text-gray-700">4%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gray-500 h-2 rounded-full" style={{ width: '4%' }}></div>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center text-sm text-gray-600">
                Total installed capacity: ~1,850 MW
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Telecommunications</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Mobile Phone Coverage</span>
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">82%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Internet Access</span>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">45%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Broadband Subscribers</span>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">28%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Mobile Network Towers</span>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">685</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Internet Service Providers</span>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">12</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <div className="mt-16 p-6 bg-blue-50 rounded-lg">
          <h3 className="text-2xl font-bold font-serif text-blue-900 mb-4">Data Analysis</h3>
          <p className="text-gray-700 mb-4">
            The statistical data presented here highlights several key insights about Pakistan Occupied Kashmir:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
            <li>The region has a predominantly young population, with over 60% under the age of 30, creating both challenges for education and employment as well as opportunities for economic growth.</li>
            <li>The economy remains largely agriculture-based, though tourism and services are growing sectors, particularly in urban areas.</li>
            <li>Infrastructure development shows significant disparity between urban and rural areas, with major development concentrated along the CPEC route.</li>
            <li>Education indicators suggest improving literacy rates but continued gender disparities in educational access and outcomes.</li>
            <li>Healthcare infrastructure remains limited, with access to specialized care concentrated in major urban centers.</li>
          </ul>
          <p className="text-gray-700">
            These statistics provide a quantitative foundation for understanding the socio-economic landscape of POK, 
            though they should be considered alongside qualitative research and on-the-ground perspectives for a 
            comprehensive understanding of the region.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StatisticsPage;