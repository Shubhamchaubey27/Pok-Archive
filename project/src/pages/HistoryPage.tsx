import React, { useState } from 'react';
import PageHeader from '../components/shared/PageHeader';

const HistoryPage: React.FC = () => {
  const [expandedPeriod, setExpandedPeriod] = useState<string | null>(null);

  const timelineEvents = [
    {
      period: "Pre-1947",
      title: "Before Partition",
      events: [
        {
          year: "1846",
          title: "Treaty of Amritsar",
          description: "The princely state of Jammu and Kashmir was created through the Treaty of Amritsar between the British and Gulab Singh.",
          details: [
            "The treaty was signed on March 16, 1846",
            "Gulab Singh paid 7.5 million Nanakshahee rupees to the British",
            "The treaty gave Gulab Singh control over Kashmir Valley, Ladakh, and Gilgit-Baltistan",
            "This marked the beginning of Dogra rule in Kashmir"
          ]
        },
        {
          year: "1931",
          title: "Kashmir Uprising",
          description: "Major civil unrest erupted against Dogra rule, marking the beginning of the modern political awakening in Kashmir.",
          details: [
            "July 13, 1931: 22 protesters were killed outside Srinagar Central Jail",
            "The uprising led to the formation of the first political organization in Kashmir",
            "Demands included religious freedom and basic civil rights",
            "The event is remembered as Martyrs' Day in Kashmir"
          ]
        },
        {
          year: "1932-1946",
          title: "Political Movements",
          description: "Various political movements emerged demanding greater rights and representation for Kashmiris.",
          details: [
            "Formation of the All Jammu and Kashmir Muslim Conference in 1932",
            "Sheikh Abdullah transformed the Muslim Conference into National Conference in 1939",
            "The 'Quit Kashmir' movement against Dogra rule in 1946",
            "Growing demands for democratic reforms and self-governance"
          ]
        }
      ]
    },
    {
      period: "1947-1948",
      title: "Partition and First War",
      events: [
        {
          year: "August 1947",
          title: "Independence and Partition",
          description: "The partition of British India led to uncertainty about Kashmir's future.",
          details: [
            "Maharaja Hari Singh sought to maintain independence",
            "Popular movements were divided on accession",
            "Strategic importance of Kashmir became evident",
            "Complex demographic and political factors influenced decisions"
          ]
        },
        {
          year: "October 1947",
          title: "Tribal Invasion",
          description: "Pakistani tribals invaded Kashmir, leading to a request for Indian military assistance.",
          details: [
            "October 22: Tribal invasion began from Pakistan",
            "Maharaja signed Instrument of Accession to India",
            "Indian Army airlifted to defend Srinagar",
            "First Indo-Pakistani War began"
          ]
        },
        {
          year: "1948",
          title: "UN Intervention",
          description: "The United Nations became involved in the Kashmir dispute.",
          details: [
            "UN Security Council passed Resolution 47",
            "Ceasefire established on January 1, 1949",
            "Creation of ceasefire line (later LoC)",
            "UN Military Observer Group established"
          ]
        }
      ]
    },
    {
      period: "1949-1963",
      title: "Early Administration",
      events: [
        {
          year: "1949",
          title: "Administrative Division",
          description: "Pakistan established separate administrative control over occupied territories.",
          details: [
            "Creation of 'Azad Kashmir' government",
            "Separation of Northern Areas (Gilgit-Baltistan)",
            "Implementation of different administrative systems",
            "Economic integration with Pakistan began"
          ]
        },
        {
          year: "1955-1960",
          title: "Political Changes",
          description: "Significant political and administrative changes occurred in the region.",
          details: [
            "Introduction of Basic Democracies system",
            "Changes in local governance structure",
            "Integration with Pakistan's economic system",
            "Development of separate identity"
          ]
        },
        {
          year: "1963",
          title: "Sino-Pakistan Agreement",
          description: "Pakistan ceded Trans-Karakoram Tract to China.",
          details: [
            "5,180 square kilometers transferred to China",
            "Strategic implications for the region",
            "Impact on territorial disputes",
            "International reactions to the agreement"
          ]
        }
      ]
    },
    {
      period: "1965-1971",
      title: "Wars and Changes",
      events: [
        {
          year: "1965",
          title: "Second Kashmir War",
          description: "Another major conflict between India and Pakistan over Kashmir.",
          details: [
            "Operation Gibraltar launched by Pakistan",
            "Indian counter-offensive across the ceasefire line",
            "UN-mandated ceasefire on September 23",
            "Tashkent Declaration signed in January 1966"
          ]
        },
        {
          year: "1971",
          title: "Impact of Bangladesh War",
          description: "The creation of Bangladesh affected the Kashmir situation.",
          details: [
            "Changed regional power dynamics",
            "New strategic considerations",
            "Simla Agreement's impact on Kashmir",
            "Redefinition of ceasefire line as Line of Control"
          ]
        }
      ]
    },
    {
      period: "1972-1989",
      title: "Relative Peace",
      events: [
        {
          year: "1972",
          title: "Simla Agreement",
          description: "Bilateral agreement between India and Pakistan establishing the Line of Control.",
          details: [
            "Formal establishment of Line of Control",
            "Commitment to bilateral resolution",
            "Changes in regional administration",
            "Impact on local populations"
          ]
        },
        {
          year: "1975-1985",
          title: "Development Period",
          description: "Focus on development and infrastructure in Pakistan-occupied Kashmir.",
          details: [
            "Construction of Mangla Dam",
            "Development of road networks",
            "Educational institutions established",
            "Economic integration with Pakistan"
          ]
        }
      ]
    },
    {
      period: "1989-2000",
      title: "Rising Tensions",
      events: [
        {
          year: "1989",
          title: "Insurgency Begins",
          description: "Start of militant activities and increased tensions.",
          details: [
            "Rise of militant groups",
            "Impact on civilian population",
            "Cross-border terrorism increases",
            "International attention grows"
          ]
        },
        {
          year: "1999",
          title: "Kargil War",
          description: "Pakistani forces and militants occupied Indian positions in Kargil.",
          details: [
            "Operation Vijay launched by India",
            "International pressure on Pakistan",
            "Indian military success",
            "Withdrawal of Pakistani forces"
          ]
        }
      ]
    },
    {
      period: "2001-Present",
      title: "Recent Developments",
      events: [
        {
          year: "2001-2003",
          title: "Military Standoff",
          description: "Tension escalates following terrorist attacks on Indian Parliament.",
          details: [
            "Operation Parakram launched",
            "International diplomatic intervention",
            "Economic impact of tensions",
            "Eventually de-escalation achieved"
          ]
        },
        {
          year: "2005",
          title: "Earthquake Impact",
          description: "Major earthquake affects both sides of Kashmir.",
          details: [
            "Massive destruction in POK",
            "International aid response",
            "Recovery and reconstruction efforts",
            "Changes in regional cooperation"
          ]
        },
        {
          year: "2010-2020",
          title: "Modern Developments",
          description: "Recent changes and developments in the region.",
          details: [
            "CPEC projects and their impact",
            "Constitutional changes",
            "Demographic shifts",
            "Current challenges and issues"
          ]
        },
        {
          year: "2020-Present",
          title: "Contemporary Situation",
          description: "Current status and ongoing developments.",
          details: [
            "Impact of global pandemic",
            "Economic challenges",
            "Political developments",
            "International relations"
          ]
        }
      ]
    }
  ];

  return (
    <div>
      <PageHeader 
        title="Comprehensive Historical Timeline"
        subtitle="A detailed examination of events that shaped Pakistan Occupied Kashmir"
        backgroundImage="https://images.pexels.com/photos/3847770/pexels-photo-3847770.jpeg"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {timelineEvents.map((period, periodIndex) => (
          <div key={periodIndex} className="mb-16">
            <button 
              onClick={() => setExpandedPeriod(expandedPeriod === period.period ? null : period.period)}
              className="w-full text-left"
            >
              <div className="border-l-4 border-blue-700 pl-4 flex justify-between items-center">
                <h3 className="text-2xl font-bold font-serif text-blue-900">
                  {period.period}: {period.title}
                </h3>
                <svg 
                  className={`h-6 w-6 transform transition-transform ${expandedPeriod === period.period ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
            
            <div className={`mt-8 transition-all duration-300 ${expandedPeriod === period.period ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
              {period.events.map((event, eventIndex) => (
                <div key={eventIndex} className="relative pl-8 pb-8 before:content-[''] before:absolute before:left-0 before:top-2 before:w-3 before:h-3 before:bg-blue-700 before:rounded-full after:content-[''] after:absolute after:left-[6px] after:top-5 after:bottom-0 after:w-[1px] after:bg-gray-300 last:after:hidden">
                  <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className="flex flex-wrap justify-between items-start mb-4">
                      <h4 className="text-xl font-bold text-blue-900">{event.title}</h4>
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                        {event.year}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-4">{event.description}</p>
                    {event.details && (
                      <div className="mt-4 pl-4 border-l-2 border-blue-200">
                        <ul className="space-y-2">
                          {event.details.map((detail, idx) => (
                            <li key={idx} className="text-gray-600">• {detail}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryPage;