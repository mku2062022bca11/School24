import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Shield, Bus } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const SchoolLife = () => {
  const { theme } = useTheme();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [currentTime, setCurrentTime] = useState('8:00 AM');

  const clubs = [
    {
      title: "Eco Club",
      description: "Environmental awareness and sustainability projects",
      image: "./Schoollife/SchoollifeImg1.jpeg",
      activities: ["Tree plantation", "Recycling drives", "Organic farming"],
      impact: "Reduced carbon footprint by 40%",
      award: "Green School of the Year 2023",
      icon: "🌱"
    },
    {
      title: "Robotics Lab",
      description: "Technology innovation and programming",
      image: "./Schoollife/SchoollifeImg2.jpeg",
      activities: ["3D printing", "Arduino projects", "AI development"],
      impact: "State-level winners in tech innovation",
      award: "National Robotics Championship",
      icon: "🤖"
    },
    {
      title: "Yoga & Wellness",
      description: "Mental and physical well-being programs",
      image: "./Schoollife/SchoollifeImg3.jpeg",
      activities: ["Daily meditation", "Stress management", "Mindfulness"],
      impact: "Improved focus and emotional well-being",
      award: "Wellness School Award 2023",
      icon: "🧘"
    },
    {
      title: "Theatre & Cultural Studio",
      description: "Creative expression and performing arts",
      image: "./Schoollife/SchoollifeImg4.jpeg",
      activities: ["Drama productions", "Cultural shows", "Stage management"],
      impact: "Professional sound and lighting equipment",
      award: "Best School Drama Festival",
      icon: "🎭"
    }
  ];

  const schedule = [
    { time: '8:00 AM', activity: 'Morning Assembly', description: 'Daily inspiration and announcements', active: true },
    { time: '8:30 AM', activity: 'First Period Begins', description: 'Core academic subjects', active: false },
    { time: '10:30 AM', activity: 'Healthy Break Time', description: 'Nutritious snacks and play', active: false },
    { time: '11:00 AM', activity: 'Academic Sessions Continue', description: 'Interactive learning sessions', active: false },
    { time: '1:00 PM', activity: 'Lunch & Recreation', description: 'Balanced meals and social time', active: false },
    { time: '2:00 PM', activity: 'Afternoon Classes', description: 'Specialized subjects and labs', active: false },
    { time: '3:30 PM', activity: 'School Dismissal', description: 'End of regular school hours', active: false },
    { time: '4:00 PM', activity: 'Extra-curricular Activities', description: 'Clubs, sports, and hobbies', active: false },
    { time: '5:30 PM', activity: 'Extended Care (Optional)', description: 'After-school supervision', active: false }
  ];

  const galleryImages = [
    { url: "./Schoollife/SchoollifeImg5.jpeg", category: "academics", title: "Science Lab" },
    { url: "./Schoollife/SchoollifeImg6.jpeg", category: "sports", title: "Basketball Court" },
    { url: "./Schoollife/SchoollifeImg7.jpeg", category: "technology", title: "Computer Lab" },
    { url: "./Schoollife/SchoollifeImg8.jpeg", category: "arts", title: "Art Studio" },
    { url: "./Schoollife/SchoollifeImg9.jpeg", category: "environment", title: "Garden Area" },
    { url: "./Schoollife/SchoollifeImg10.jpeg", category: "wellness", title: "Yoga Hall" }
  ];

  const filters = [
    { id: 'all', label: 'All Photos' },
    { id: 'academics', label: 'Academics' },
    { id: 'sports', label: 'Sports' },
    { id: 'arts', label: 'Arts' },
    { id: 'technology', label: 'Technology' }
  ];

  const filteredImages = selectedFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedFilter);

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-red-100"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className={`text-5xl md:text-6xl font-bold ${theme.primaryDark} mb-6`}>
              School Life
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience vibrant campus life filled with learning, growth, and endless opportunities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Clubs Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Our Clubs & Activities</h2>
            <p className="text-gray-600 text-lg">Discover your passion and develop new skills</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {clubs.map((club, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 group"
              >
                <div className="relative">
                  <img
                    src={club.image}
                    alt={club.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 text-4xl bg-white/90 rounded-full p-2 backdrop-blur-sm">
                    {club.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className={`text-2xl font-bold ${theme.primaryDark} mb-3`}>{club.title}</h3>
                  <p className="text-gray-600 mb-4">{club.description}</p>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Activities:</h4>
                      <div className="flex flex-wrap gap-2">
                        {club.activities.map((activity, idx) => (
                          <span
                            key={idx}
                            className={`px-3 py-1 ${theme.bgPrimaryLight} ${theme.primary} rounded-full text-sm font-medium`}
                          >
                            {activity}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🏆</span>
                      <span className="text-sm font-medium text-gray-600">{club.award}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Day in School Timeline */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>A Day in Our School</h2>
            <p className="text-gray-600 text-lg">Experience our structured yet flexible daily routine</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-4">
              {schedule.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 cursor-pointer ${
                    item.time === currentTime
                      ? `${theme.bgPrimary} text-white shadow-lg scale-105`
                      : 'bg-white hover:bg-gray-50 shadow-md'
                  }`}
                  onClick={() => setCurrentTime(item.time)}
                >
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full ${
                    item.time === currentTime ? 'bg-white/20' : theme.bgPrimaryLight
                  }`}>
                    <Clock className={`w-6 h-6 ${
                      item.time === currentTime ? 'text-white' : theme.primary
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className={`font-bold text-lg ${
                      item.time === currentTime ? 'text-white' : theme.primaryDark
                    }`}>
                      {item.time}
                    </div>
                    <div className={`font-semibold ${
                      item.time === currentTime ? 'text-white' : 'text-gray-800'
                    }`}>
                      {item.activity}
                    </div>
                    <div className={`text-sm ${
                      item.time === currentTime ? 'text-white/80' : 'text-gray-600'
                    }`}>
                      {item.description}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="sticky top-8">
              <motion.div
                key={currentTime}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
              >
                <div className="text-center">
                  <div className={`text-6xl mb-4 ${theme.primary}`}>⏰</div>
                  <h3 className={`text-2xl font-bold ${theme.primaryDark} mb-2`}>
                    {schedule.find(s => s.time === currentTime)?.activity}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {schedule.find(s => s.time === currentTime)?.description}
                  </p>
                  <div className={`text-4xl font-bold ${theme.primary} mb-4`}>
                    {currentTime}
                  </div>
                  <div className="flex justify-center">
                    <div className={`px-6 py-2 ${theme.bgPrimaryLight} ${theme.primary} rounded-full text-sm font-medium`}>
                      Current Focus
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Campus Gallery</h2>
            <p className="text-gray-600 text-lg">Explore our beautiful facilities and activities</p>
          </motion.div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <motion.button
                key={filter.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedFilter === filter.id
                    ? `${theme.bgPrimary} text-white shadow-lg`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>

          {/* Image Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={`${image.category}-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-lg font-bold">{image.title}</h3>
                  <p className="text-sm text-white/80 capitalize">{image.category}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Transport & Safety */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Transport & Safety</h2>
            <p className="text-gray-600 text-lg">Safe and reliable transportation for peace of mind</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "GPS-Enabled Buses", description: "Real-time tracking for parents", icon: Bus, color: "bg-blue-100 text-blue-600" },
              { title: "25 Routes", description: "Covering 50km radius", icon: MapPin, color: "bg-green-100 text-green-600" },
              { title: "CCTV Monitoring", description: "Complete security coverage", icon: Shield, color: "bg-purple-100 text-purple-600" },
              { title: "Parent App", description: "Live notifications and updates", icon: Clock, color: "bg-orange-100 text-orange-600" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg text-center border border-gray-100"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className={`text-xl font-bold ${theme.primaryDark} mb-2`}>{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SchoolLife;