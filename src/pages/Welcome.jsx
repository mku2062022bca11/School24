import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Play, Award, Users, BookOpen } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import AnimatedCounter from "../components/AnimatedCounter";
import TypingAnimation from "../components/TypingAnimation";

const Welcome = () => {
  const { theme } = useTheme();
  const [currentBanner, setCurrentBanner] = useState(0);

  const bannerItems = [
    "Science Exhibition 2024: Student Innovation Showcase",
    "Digital Art Competition: Creative Minds at Work",
    "Eco Club Initiative: Green Warriors in Action",
    "Robotics Championship: Tech Innovators",
    "Cultural Fest 2024: Celebrating Diversity",
    "Sports Excellence: Champions in Making",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % bannerItems.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background with Parallax Effect */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-purple-900/80"></div>
          <img
            src="./Welcome/WelcomeImg1.jpeg"
            alt="Modern Classroom"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Animated Mascot Character */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute top-20 right-10 z-10"
        >
          <div className="text-6xl animate-bounce">🎓</div>
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <TypingAnimation
                texts={[
                  "Educating Minds.",
                  "Inspiring Hearts.",
                  "Building Future.",
                ]}
                speed={150}
              />
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Where Innovation Meets Excellence in CBSE Education
            </p>
            <p className="text-lg mb-12 max-w-2xl mx-auto text-gray-300">
              Discover a world of limitless possibilities at OB365 School, where
              cutting-edge technology blends seamlessly with time-tested values
              to nurture tomorrow's leaders.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`${theme.bgPrimary} hover:opacity-90 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300`}
              >
                Explore Our Campus <ChevronRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2 backdrop-blur-sm transition-all duration-300"
              >
                <Play className="w-5 h-5" />
                Virtual Tour
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute bottom-10 left-10 text-white/30 text-4xl"
        >
          📚
        </motion.div>
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
          className="absolute top-40 left-20 text-white/30 text-3xl"
        >
          🌟
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: 2500, label: "Students", suffix: "+" },
              { icon: BookOpen, value: 150, label: "Teachers", suffix: "+" },
              { icon: Award, value: 85, label: "Awards", suffix: "+" },
              {
                icon: Users,
                value: 25,
                label: "Years of Excellence",
                suffix: "",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon
                  className={`w-12 h-12 ${theme.primary} mx-auto mb-4`}
                />
                <div className={`text-4xl font-bold ${theme.primaryDark} mb-2`}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rotating Banner */}
      <section className="py-16 bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Student Achievements & Activities
            </h2>
            <div className="h-20 flex items-center justify-center">
              <motion.div
                key={currentBanner}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-xl text-gray-700 text-center"
              >
                {bannerItems[currentBanner]}
              </motion.div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image:
                  "./Welcome/WelcomeImg2.jpeg",
                title: "Science Innovation",
              },
              {
                image:
                  "./Welcome/WelcomeImg3.jpeg",
                title: "Digital Art",
              },
              {
                image:
                  "./Welcome/WelcomeImg4.jpeg",
                title: "Robotics Lab",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -10 }}
                className="relative overflow-hidden rounded-xl shadow-lg"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${theme.bgPrimary} hover:opacity-90 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300`}
            >
              View All Activities
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Welcome;
