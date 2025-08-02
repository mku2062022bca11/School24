import React from "react";
import { motion } from "framer-motion";
import { Calendar, Award, Heart, Target, Shield } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const WhoWeAre = () => {
  const { theme } = useTheme();

  const milestones = [
    { year: 1999, event: "School Founded", icon: "🏫" },
    { year: 2001, event: "CBSE Affiliation Received", icon: "📜" },
    { year: 2005, event: "First Smart Classrooms", icon: "💻" },
    { year: 2010, event: "Green School Certification", icon: "🌱" },
    { year: 2015, event: "Digital Learning Initiative", icon: "📱" },
    { year: 2020, event: "AI-Powered Education Launch", icon: "🤖" },
    { year: 2023, event: "100% Pass Rate Achievement", icon: "🎯" },
  ];

  const values = [
    {
      title: "Respect",
      description:
        "Honoring diversity, encouraging collaboration, and fostering mutual understanding",
      icon: Heart,
      color: "bg-pink-100 text-pink-600",
    },
    {
      title: "Integrity",
      description:
        "Building character through honest practices and ethical decision-making",
      icon: Shield,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Excellence",
      description:
        "Pursuing the highest standards in academics, sports, and personal development",
      icon: Target,
      color: "bg-yellow-100 text-yellow-600",
    },
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-purple-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1
              className={`text-5xl md:text-6xl font-bold ${theme.primaryDark} mb-6`}
            >
              Who We Are
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A legacy of educational excellence, innovation, and character
              building that spans over two decades
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Our Journey
            </h2>
            <p className="text-gray-600 text-lg">
              Milestones that shaped our educational excellence
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-indigo-200 to-purple-200"></div>

            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div
                  className={`w-1/2 ${
                    index % 2 === 0 ? "pr-12 text-right" : "pl-12"
                  }`}
                >
                  <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{milestone.icon}</span>
                      <span className={`text-2xl font-bold ${theme.primary}`}>
                        {milestone.year}
                      </span>
                    </div>
                    <p className="text-gray-700 font-medium">
                      {milestone.event}
                    </p>
                  </div>
                </div>

                <div
                  className={`absolute left-1/2 transform -translate-x-1/2 w-6 h-6 ${theme.bgPrimary} rounded-full border-4 border-white shadow-lg`}
                ></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-20 bg-gradient-to-r from-indigo-50 to-purple-50 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 text-6xl text-indigo-200 animate-pulse">
            💫
          </div>
          <div className="absolute bottom-20 right-10 text-5xl text-purple-200 animate-bounce">
            ✨
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="./Whoweare/WhoweareImg1.jpeg"
                alt="Dr. Priya Sharma"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-6`}>
                Founder's Message
              </h2>
              <blockquote className="text-lg text-gray-700 italic leading-relaxed">
                "Education is not just about academic excellence; it's about
                building character, nurturing creativity, and inspiring young
                minds to dream big. At OB365 School, we believe every child has
                the potential to change the world."
              </blockquote>
              <cite className={`text-xl font-bold ${theme.primary} block`}>
                - Dr. Priya Sharma, Founder & Principal
              </cite>
            </motion.div>
          </div>
        </div>
      </section>

      {/* School Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Our Core Values
            </h2>
            <p className="text-gray-600 text-lg">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 h-full transform transition-all duration-300 group-hover:shadow-2xl">
                  <div
                    className={`w-16 h-16 ${value.color} rounded-full flex items-center justify-center mb-6 mx-auto`}
                  >
                    <value.icon className="w-8 h-8" />
                  </div>
                  <h3
                    className={`text-2xl font-bold ${theme.primaryDark} mb-4 text-center`}
                  >
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Certifications & Recognition
            </h2>
            <p className="text-gray-600 text-lg">
              Officially recognized and certified for excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "CBSE Affiliation", value: "1030XXX", icon: "📜" },
              {
                title: "Trust Registration",
                value: "TR/2024/NGO/001",
                icon: "🏛️",
              },
              {
                title: "ISO Certification",
                value: "ISO 9001:2015",
                icon: "⭐",
              },
              {
                title: "Green School Award",
                value: "Eco Excellence 2023",
                icon: "🌱",
              },
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-6 shadow-lg text-center border border-gray-100"
              >
                <div className="text-4xl mb-4">{cert.icon}</div>
                <h3 className={`font-bold ${theme.primaryDark} mb-2`}>
                  {cert.title}
                </h3>
                <p className="text-sm text-gray-600">{cert.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhoWeAre;
