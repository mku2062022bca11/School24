import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Users, Lightbulb, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const LearningFramework = () => {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState('primary');
  const [currentWeek, setCurrentWeek] = useState(0);

  const tabs = [
    { id: 'primary', label: 'Primary Wing', subtitle: 'Grades 1-5', icon: '🌱' },
    { id: 'middle', label: 'Middle Wing', subtitle: 'Grades 6-8', icon: '🌿' },
    { id: 'senior', label: 'Senior Wing', subtitle: 'Grades 9-12', icon: '🌳' }
  ];

  const primarySubjects = [
    { name: 'Foundation Learning', icon: '📚', color: 'bg-blue-100 text-blue-600' },
    { name: 'Creative Arts', icon: '🎨', color: 'bg-pink-100 text-pink-600' },
    { name: 'Science Lab', icon: '🔬', color: 'bg-green-100 text-green-600' },
    { name: 'Language Development', icon: '🗣️', color: 'bg-purple-100 text-purple-600' },
    { name: 'Physical Education', icon: '⚽', color: 'bg-orange-100 text-orange-600' },
    { name: 'Life Skills', icon: '🤝', color: 'bg-yellow-100 text-yellow-600' }
  ];

  const middleSubjects = [
    { name: 'Core Subjects', icon: '📖', color: 'bg-blue-100 text-blue-600' },
    { name: 'STEM Programs', icon: '🤖', color: 'bg-indigo-100 text-indigo-600' },
    { name: 'Digital Literacy', icon: '💻', color: 'bg-green-100 text-green-600' },
    { name: 'Arts Integration', icon: '🎭', color: 'bg-pink-100 text-pink-600' },
    { name: 'Sports Excellence', icon: '🏆', color: 'bg-orange-100 text-orange-600' },
    { name: 'Leadership Training', icon: '👑', color: 'bg-yellow-100 text-yellow-600' }
  ];

  const seniorSubjects = [
    { name: 'Stream Options', icon: '🎯', color: 'bg-blue-100 text-blue-600' },
    { name: 'Advanced Labs', icon: '⚗️', color: 'bg-purple-100 text-purple-600' },
    { name: 'Career Counseling', icon: '🎓', color: 'bg-green-100 text-green-600' },
    { name: 'Research Projects', icon: '🔍', color: 'bg-pink-100 text-pink-600' },
    { name: 'Competitive Exam Prep', icon: '📝', color: 'bg-orange-100 text-orange-600' },
    { name: 'Industry Connect', icon: '🏢', color: 'bg-yellow-100 text-yellow-600' }
  ];

  const weeklyPlans = [
    {
      week: "Week 1",
      theme: "Foundation Building",
      activities: ["Reading Skills", "Number Concepts", "Art & Craft", "Music Appreciation"],
      image: "./Learning/LearningImg1.jpeg"
    },
    {
      week: "Week 2",
      theme: "Scientific Thinking",
      activities: ["Science Experiments", "Math Problem Solving", "Creative Writing", "Sports Day"],
      image: "./Learning/LearningImg2.jpeg"
    },
    {
      week: "Week 3",
      theme: "Cultural Exploration",
      activities: ["Social Studies", "Language Arts", "Drama Workshop", "Field Trip"],
      image: "./Learning/LearningImg3.jpeg"
    }
  ];

  const specialPrograms = [
    {
      title: "Moral Hour",
      description: "Daily values education and character building",
      icon: "❤️",
      gradient: "from-red-400 to-pink-600"
    },
    {
      title: "Eco Class",
      description: "Environmental awareness and sustainability projects",
      icon: "🌍",
      gradient: "from-green-400 to-emerald-600"
    },
    {
      title: "Innovation Lab",
      description: "Maker space for creative problem-solving",
      icon: "💡",
      gradient: "from-yellow-400 to-orange-600"
    }
  ];

  const getSubjectsForTab = (tab) => {
    switch (tab) {
      case 'primary': return primarySubjects;
      case 'middle': return middleSubjects;
      case 'senior': return seniorSubjects;
      default: return primarySubjects;
    }
  };

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className={`text-5xl md:text-6xl font-bold ${theme.primaryDark} mb-6`}>
              Learning Framework
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive education tailored for every stage of your child's development
            </p>
          </motion.div>
        </div>
      </section>

      {/* Horizontal Tabs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <div className="flex flex-col md:flex-row justify-center gap-4 mb-16">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative px-8 py-6 rounded-2xl transition-all duration-300 ${
                  activeTab === tab.id
                    ? `${theme.bgPrimary} text-white shadow-lg`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{tab.icon}</span>
                  <div className="text-left">
                    <div className="font-bold text-lg">{tab.label}</div>
                    <div className={`text-sm ${activeTab === tab.id ? 'text-white/80' : 'text-gray-500'}`}>
                      {tab.subtitle}
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getSubjectsForTab(activeTab).map((subject, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 group cursor-pointer"
                  >
                    <div className={`w-16 h-16 ${subject.color} rounded-full flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-2xl">{subject.icon}</span>
                    </div>
                    <h3 className={`text-xl font-bold ${theme.primaryDark} text-center mb-2`}>
                      {subject.name}
                    </h3>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Weekly Learning Plan Carousel */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Weekly Learning Plans</h2>
            <p className="text-gray-600 text-lg">Interactive and engaging weekly themes</p>
          </motion.div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <motion.div
                key={currentWeek}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="bg-white"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="p-8 lg:p-12">
                    <div className={`inline-block px-4 py-2 ${theme.bgPrimary} text-white rounded-full text-sm font-medium mb-4`}>
                      {weeklyPlans[currentWeek].week}
                    </div>
                    <h3 className={`text-3xl font-bold ${theme.primaryDark} mb-6`}>
                      {weeklyPlans[currentWeek].theme}
                    </h3>
                    <div className="space-y-3">
                      {weeklyPlans[currentWeek].activities.map((activity, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-3"
                        >
                          <div className={`w-3 h-3 ${theme.bgPrimary} rounded-full`}></div>
                          <span className="text-gray-700">{activity}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className="relative">
                    <img
                      src={weeklyPlans[currentWeek].image}
                      alt={weeklyPlans[currentWeek].theme}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentWeek((prev) => (prev - 1 + weeklyPlans.length) % weeklyPlans.length)}
                className={`p-3 ${theme.bgPrimary} text-white rounded-full shadow-lg`}
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentWeek((prev) => (prev + 1) % weeklyPlans.length)}
                className={`p-3 ${theme.bgPrimary} text-white rounded-full shadow-lg`}
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {weeklyPlans.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentWeek(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentWeek ? theme.bgPrimary : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Special Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Special Focus Programs</h2>
            <p className="text-gray-600 text-lg">Unique programs that set us apart</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specialPrograms.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${program.gradient} opacity-90`}></div>
                <div className="relative p-8 text-white">
                  <div className="text-6xl mb-4 text-center">{program.icon}</div>
                  <h3 className="text-2xl font-bold mb-4 text-center">{program.title}</h3>
                  <p className="text-center text-white/90">{program.description}</p>
                </div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LearningFramework;