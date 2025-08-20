import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Medal, Shield, Anchor, PlaneTakeoff } from 'lucide-react';

const ArmedForcesPage: React.FC = () => {
  const [selectedHero, setSelectedHero] = useState<number | null>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const kargil_martyrs = [
    {
      name: "Captain Vikram Batra, PVC",
      unit: "13 JAK Rifles",
      operation: "Operation Vijay",
      date: "July 7, 1999",
      image: "https://images.pexels.com/photos/2387877/pexels-photo-2387877.jpeg",
      story: "Captain Vikram Batra led one of the toughest operations in mountain warfare in Indian military history. He was instrumental in recapturing Point 5140 and Point 4875. His war cry 'Yeh Dil Maange More!' became legendary. He made the supreme sacrifice while clearing enemy positions to protect his fellow soldiers.",
      achievements: [
        "Posthumously awarded Param Vir Chakra",
        "Captured Point 5140 and Point 4875",
        "Saved fellow soldiers at the cost of his own life",
        "Inspired generations of soldiers"
      ]
    },
    {
      name: "Major Padmapani Acharya, MVC",
      unit: "2 Rajputana Rifles",
      operation: "Capture of Tololing",
      date: "June 28, 1999",
      image: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg",
      story: "Major Padmapani Acharya led the assault on Tololing feature which was one of the most difficult operations of the Kargil War. Despite being seriously injured, he continued to lead his men and destroyed enemy bunkers. He made the supreme sacrifice but ensured the capture of the objective.",
      achievements: [
        "Posthumously awarded Maha Vir Chakra",
        "Led successful assault on Tololing",
        "Destroyed multiple enemy bunkers",
        "Inspired his troops to victory"
      ]
    },
    {
      name: "Captain Anuj Nayyar, MVC",
      unit: "17 JAT Regiment",
      operation: "Operation Vijay",
      date: "July 7, 1999",
      image: "https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg",
      story: "Captain Anuj Nayyar led the attack on Tiger Hill. He successfully destroyed four enemy bunkers and was instrumental in the capture of crucial enemy positions. He made the supreme sacrifice while clearing the last enemy position.",
      achievements: [
        "Posthumously awarded Maha Vir Chakra",
        "Captured crucial positions on Tiger Hill",
        "Destroyed four enemy bunkers",
        "Showed exceptional leadership"
      ]
    },
    // Add more heroes here...
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section with Animated Flag */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-gradient-to-b from-orange-500 via-white to-green-500 opacity-90"
        />
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="relative text-center text-white z-10"
        >
          <h1 className="text-6xl font-bold mb-6">Tribute to Our Heroes</h1>
          <p className="text-2xl">Honoring those who sacrificed everything for our nation</p>
        </motion.div>
      </div>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-lg shadow-lg bg-blue-50"
            >
              <PlaneTakeoff className="w-16 h-16 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Indian Air Force</h3>
              <p className="text-gray-600">Touch the sky with glory</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-lg shadow-lg bg-green-50"
            >
              <Shield className="w-16 h-16 text-green-600 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Indian Army</h3>
              <p className="text-gray-600">Service Before Self</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-lg shadow-lg bg-blue-50"
            >
              <Anchor className="w-16 h-16 text-blue-800 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Indian Navy</h3>
              <p className="text-gray-600">शं नो वरुणः (May Varuna be auspicious unto us)</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Kargil War Heroes Section */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">Kargil War Heroes</h2>
            <p className="text-xl text-gray-600">Remembering the brave souls who made the supreme sacrifice</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {kargil_martyrs.map((hero, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-lg overflow-hidden shadow-lg cursor-pointer"
                onClick={() => setSelectedHero(index)}
              >
                <div className="relative h-64">
                  <img
                    src={hero.image}
                    alt={hero.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <Medal className="w-16 h-16 text-yellow-400" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{hero.name}</h3>
                  <p className="text-gray-600 mb-2">{hero.unit}</p>
                  <p className="text-gray-600 mb-2">{hero.operation}</p>
                  <p className="text-gray-500 text-sm">{hero.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Modal */}
      {selectedHero !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold">{kargil_martyrs[selectedHero].name}</h3>
                <button
                  onClick={() => setSelectedHero(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <img
                src={kargil_martyrs[selectedHero].image}
                alt={kargil_martyrs[selectedHero].name}
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-lg mb-2">The Story</h4>
                  <p className="text-gray-700">{kargil_martyrs[selectedHero].story}</p>
                </div>
                
                <div>
                  <h4 className="font-bold text-lg mb-2">Achievements</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    {kargil_martyrs[selectedHero].achievements.map((achievement, index) => (
                      <li key={index} className="text-gray-700">{achievement}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-4">
                  <p className="text-sm text-gray-500">
                    Unit: {kargil_martyrs[selectedHero].unit}<br />
                    Operation: {kargil_martyrs[selectedHero].operation}<br />
                    Date: {kargil_martyrs[selectedHero].date}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Contact Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Share Your Story</h2>
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2">Name</label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Email</label>
              <input
                type="email"
                defaultValue=""
                className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Message</label>
              <textarea
                className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-500"
                rows={6}
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Submit
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ArmedForcesPage;