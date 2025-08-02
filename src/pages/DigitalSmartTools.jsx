import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Wifi, Bell, BookOpen, Video, Award, Star, Play } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const DigitalSmartTools = () => {
  const { theme } = useTheme();
  const [hoveredCard, setHoveredCard] = useState(null);

  const smartTools = [
    {
      title: "Interactive Whiteboards",
      description: "75-inch 4K displays in every classroom",
      icon: Monitor,
      features: ["4K Ultra HD Display", "Multi-touch Support", "Wireless Connectivity", "Educational Software"],
      image: "./Digital/DigitalImg1.jpeg",
      gradient: "from-blue-400 to-blue-600"
    },
    {
      title: "High-Speed Wi-Fi",
      description: "Seamless internet connectivity throughout campus",
      icon: Wifi,
      features: ["1 Gbps Speed", "Campus-wide Coverage", "Student Devices Support", "Content Filtering"],
      image: "./Digital/DigitalImg2.jpeg",
      gradient: "from-green-400 to-green-600"
    },
    {
      title: "Digital Attendance",
      description: "RFID-based contactless attendance system",
      icon: Bell,
      features: ["RFID Cards", "Real-time Updates", "Parent Notifications", "Analytics Dashboard"],
      image: "./Digital/DigitalImg3.jpeg",
      gradient: "from-purple-400 to-purple-600"
    },
    {
      title: "E-Notice Board",
      description: "Digital displays for announcements and updates",
      icon: Bell,
      features: ["LED Displays", "Automated Scheduling", "Emergency Alerts", "Archive System"],
      image: "./Digital/DigitalImg4.jpeg",
      gradient: "from-orange-400 to-orange-600"
    }
  ];

  const lmsFeatures = [
    { title: "Student Portal", description: "Access assignments, grades, and resources", icon: BookOpen },
    { title: "Teacher Dashboard", description: "Lesson planning and progress tracking", icon: Monitor },
    { title: "Parent Access", description: "Monitor child's academic journey", icon: Bell },
    { title: "Mobile App", description: "On-the-go access to school information", icon: Video }
  ];

  const gamificationElements = [
    { title: "Achievement Badges", description: "Recognition for learning milestones", stars: 5, icon: "🏆" },
    { title: "Progress Tracking", description: "Visual learning journey representation", stars: 4, icon: "📊" },
    { title: "Interactive Quizzes", description: "Fun learning through educational games", stars: 5, icon: "🎯" },
    { title: "Leaderboards", description: "Friendly competition among students", stars: 4, icon: "🥇" }
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-cyan-100"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className={`text-5xl md:text-6xl font-bold ${theme.primaryDark} mb-6`}>
              Digital Smart Tools
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Cutting-edge technology that transforms the learning experience and prepares students for the digital age
            </p>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl mb-8"
            >
              💻
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Smart Classroom Tools */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Smart Classroom Technology</h2>
            <p className="text-gray-600 text-lg">Revolutionary tools that make learning interactive and engaging</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {smartTools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transform transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl">
                  <div className="relative">
                    <img
                      src={tool.image}
                      alt={tool.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-r ${tool.gradient} opacity-0 group-hover:opacity-80 transition-opacity duration-500`}></div>
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3">
                      <tool.icon className={`w-8 h-8 ${theme.primary}`} />
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: hoveredCard === index ? 1 : 0 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                        <Play className="w-12 h-12 text-white" />
                      </div>
                    </motion.div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className={`text-2xl font-bold ${theme.primaryDark} mb-3`}>{tool.title}</h3>
                    <p className="text-gray-600 mb-4">{tool.description}</p>
                    
                    <div className="space-y-2">
                      {tool.features.map((feature, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-center gap-3"
                        >
                          <div className={`w-2 h-2 ${theme.bgPrimary} rounded-full`}></div>
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Management System */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Learning Management System</h2>
            <p className="text-gray-600 text-lg">Comprehensive digital platform for seamless education</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {lmsFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="flex items-center gap-4 bg-white rounded-xl p-6 shadow-lg border border-gray-100 cursor-pointer"
                >
                  <div className={`w-12 h-12 ${theme.bgPrimary} rounded-lg flex items-center justify-center`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${theme.primaryDark} mb-1`}>{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 ${theme.bgPrimary} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Monitor className="w-8 h-8 text-white" />
                  </div>
                  <h3 className={`text-2xl font-bold ${theme.primaryDark} mb-2`}>Student Login Preview</h3>
                  <p className="text-gray-600">Experience our user-friendly interface</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-gray-300 rounded animate-pulse"></div>
                    <div className="h-4 bg-gray-300 rounded w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/2 animate-pulse"></div>
                  </div>
                  <div className={`${theme.bgPrimary} text-white px-4 py-2 rounded text-center font-medium`}>
                    Access Dashboard
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Learn from Home */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Learn from Home Platform</h2>
            <p className="text-gray-600 text-lg">Seamless remote learning experience</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Live Classes", description: "Interactive video sessions", icon: "📹", color: "bg-red-100 text-red-600" },
              { title: "Recorded Lectures", description: "Access to lesson replays", icon: "📚", color: "bg-blue-100 text-blue-600" },
              { title: "Digital Library", description: "E-books and resources", icon: "📖", color: "bg-green-100 text-green-600" },
              { title: "Online Assessments", description: "Quizzes and assignments", icon: "📝", color: "bg-purple-100 text-purple-600" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white rounded-xl p-6 shadow-lg text-center border border-gray-100 group cursor-pointer"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                <h3 className={`text-xl font-bold ${theme.primaryDark} mb-2`}>{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${theme.bgPrimary} hover:opacity-90 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 inline-flex items-center gap-3`}
            >
              <Video className="w-6 h-6" />
              Watch Demo Video
            </motion.button>
          </div>
        </div>
      </section>

      {/* Gamified Education */}
      <section className="py-20 bg-gradient-to-r from-yellow-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Gamified Learning Experience</h2>
            <p className="text-gray-600 text-lg">Making education fun and engaging through game elements</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {gamificationElements.map((element, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateY: -90 }}
                whileInView={{ opacity: 1, rotateY: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ rotateY: 10, scale: 1.05 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 group cursor-pointer transform-gpu"
                style={{ perspective: '1000px' }}
              >
                <div className="p-6 text-center">
                  <div className="text-4xl mb-4">{element.icon}</div>
                  <h3 className={`text-xl font-bold ${theme.primaryDark} mb-3`}>{element.title}</h3>
                  <p className="text-gray-600 mb-4">{element.description}</p>
                  
                  <div className="flex justify-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Star
                          className={`w-5 h-5 ${
                            i < element.stars ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      </motion.div>
                    ))}
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`${theme.bgPrimary} text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0`}
                  >
                    Learn More
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Experience the Future of Education</h2>
            <p className="text-xl text-white/90 mb-8">
              Join us and discover how technology can transform your child's learning journey
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-indigo-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                Schedule Demo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/30 transition-colors duration-300"
              >
                Download Brochure
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default DigitalSmartTools;