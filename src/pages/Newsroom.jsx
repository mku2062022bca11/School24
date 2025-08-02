import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Trophy, Newspaper, Clock, Play, Pause } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Newsroom = () => {
  const { theme } = useTheme();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const latestNews = [
    {
      title: "OB365 School wins State Science Exhibition 2024",
      excerpt:
        "Our students showcased innovative projects and secured first place in the state-level competition.",
      date: "2024-03-15",
      category: "Achievement",
      image:
        "./News/NewsImg1.jpeg",
      featured: true,
    },
    {
      title: "New Digital Library inaugurated with 10,000+ e-books",
      excerpt:
        "State-of-the-art digital library opens, providing students access to vast digital resources.",
      date: "2024-03-12",
      category: "Infrastructure",
      image:
        "./News/NewsImg2.jpeg",
      featured: true,
    },
    {
      title: "Eco Club receives Green School Excellence Award",
      excerpt:
        "Recognition for outstanding environmental initiatives and sustainability practices.",
      date: "2024-03-10",
      category: "Award",
      image:
        "./News/NewsImg3.jpeg",
      featured: false,
    },
    {
      title: "Annual Cultural Fest showcases student talent",
      excerpt:
        "Three-day celebration of arts, music, and cultural diversity with stunning performances.",
      date: "2024-03-08",
      category: "Event",
      image:
        "./News/NewsImg4.jpeg",
      featured: false,
    },
    {
      title: "School football team qualifies for nationals",
      excerpt:
        "Outstanding performance in state championship earns spot in national tournament.",
      date: "2024-03-05",
      category: "Sports",
      image:
        "./News/NewsImg5.jpeg",
      featured: false,
    },
    {
      title: "AI and Machine Learning course launched for Grade 11-12",
      excerpt:
        "Cutting-edge curriculum prepares students for future technology careers.",
      date: "2024-03-01",
      category: "Academic",
      image:
        "./News/NewsImg6.jpeg",
      featured: false,
    },
  ];

  const achievements = [
    {
      title: "National Robotics Championship",
      position: "2nd Place",
      icon: "🤖",
    },
    {
      title: "Inter-School Debate Competition",
      position: "1st Place",
      icon: "🗣️",
    },
    { title: "State-Level Art Contest", position: "3 Gold Medals", icon: "🎨" },
    { title: "Mathematics Olympiad", position: "15 Qualifiers", icon: "🧮" },
    {
      title: "Science Fair Innovation Award",
      position: "Best Project",
      icon: "🔬",
    },
    {
      title: "Environmental Quiz Competition",
      position: "Winners",
      icon: "🌱",
    },
  ];

  const upcomingEvents = [
    {
      title: "Annual Sports Day",
      date: "March 15, 2024",
      type: "Sports",
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Science Exhibition",
      date: "March 22, 2024",
      type: "Academic",
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Cultural Night",
      date: "April 5, 2024",
      type: "Cultural",
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Parent-Teacher Meet",
      date: "April 12, 2024",
      type: "Meeting",
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Summer Camp Registration",
      date: "April 20, 2024",
      type: "Registration",
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Graduation Ceremony",
      date: "April 30, 2024",
      type: "Ceremony",
      color: "bg-red-100 text-red-600",
    },
  ];

  const articles = [
    {
      title: "Student Voices: Our Journey Through Online Learning",
      author: "Grade 10 Students",
      excerpt:
        "Students share their experiences and insights from the digital learning transition.",
      readTime: "5 min read",
    },
    {
      title: "Innovation in Education: The Future of Classrooms",
      author: "Dr. Rajesh Kumar",
      excerpt:
        "Exploring how technology is reshaping the educational landscape.",
      readTime: "8 min read",
    },
    {
      title: "Environmental Heroes: Our Eco Club's Impact",
      author: "Eco Club Members",
      excerpt:
        "Documenting the environmental initiatives and their positive community impact.",
      readTime: "6 min read",
    },
    {
      title: "Sports Excellence: Training Champions",
      author: "Sports Department",
      excerpt:
        "Behind the scenes look at our sports programs and training methodologies.",
      readTime: "7 min read",
    },
  ];

  React.useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % achievements.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, achievements.length]);

  const featuredNews = latestNews.filter((news) => news.featured);
  const regularNews = latestNews.filter((news) => !news.featured);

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
            <h1
              className={`text-5xl md:text-6xl font-bold ${theme.primaryDark} mb-6`}
            >
              Newsroom
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest news, achievements, and events from
              OB365 School
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Featured News
            </h2>
            <p className="text-gray-600 text-lg">
              Highlighting our most significant achievements and updates
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredNews.map((news, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 group cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-3 py-1 ${theme.bgPrimary} text-white rounded-full text-sm font-medium`}
                    >
                      {news.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                    <Calendar className="w-5 h-5 text-gray-600" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-500">{news.date}</span>
                  </div>
                  <h3
                    className={`text-xl font-bold ${theme.primaryDark} mb-3 group-hover:${theme.primary} transition-colors duration-300`}
                  >
                    {news.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {news.excerpt}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Achievements Carousel */}
      <section className="py-20 bg-gradient-to-r from-yellow-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <h2 className={`text-4xl font-bold ${theme.primaryDark}`}>
                Recent Achievements
              </h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsPlaying(!isPlaying)}
                className={`p-3 ${theme.bgPrimary} text-white rounded-full shadow-lg`}
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6" />
                ) : (
                  <Play className="w-6 h-6" />
                )}
              </motion.button>
            </div>
            <p className="text-gray-600 text-lg">
              Celebrating our students' outstanding accomplishments
            </p>
          </motion.div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-xl bg-white">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className="p-12 text-center"
              >
                <div className="text-6xl mb-6">
                  {achievements[currentSlide].icon}
                </div>
                <h3 className={`text-3xl font-bold ${theme.primaryDark} mb-4`}>
                  {achievements[currentSlide].title}
                </h3>
                <div
                  className={`inline-block px-6 py-3 ${theme.bgPrimary} text-white rounded-full text-xl font-semibold`}
                >
                  {achievements[currentSlide].position}
                </div>
              </motion.div>
            </div>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {achievements.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? theme.bgPrimary : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Latest Updates
            </h2>
            <p className="text-gray-600 text-lg">
              Stay informed about our school activities and events
            </p>
          </motion.div>

          <div>
            {regularNews.map((news, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-6 group cursor-pointer break-inside-avoid"
              >
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`px-3 py-1 ${theme.bgPrimaryLight} ${theme.primary} rounded-full text-sm font-medium`}
                    >
                      {news.category}
                    </span>
                    <span className="text-sm text-gray-500">{news.date}</span>
                  </div>
                  <h3
                    className={`text-lg font-bold ${theme.primaryDark} mb-2 group-hover:${theme.primary} transition-colors duration-300`}
                  >
                    {news.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{news.excerpt}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* School Newspaper Articles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Student Newspaper
            </h2>
            <p className="text-gray-600 text-lg">
              Articles written by our talented student journalists
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 group cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Newspaper className={`w-8 h-8 ${theme.primary}`} />
                  <div>
                    <h3
                      className={`font-bold ${theme.primaryDark} group-hover:${theme.primary} transition-colors duration-300`}
                    >
                      {article.title}
                    </h3>
                    <p className="text-sm text-gray-500">by {article.author}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {article.readTime}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className={`text-sm ${theme.primary} font-medium hover:underline`}
                  >
                    Read More
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Calendar */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Upcoming Events
            </h2>
            <p className="text-gray-600 text-lg">
              Mark your calendars for these exciting events
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center group cursor-pointer"
              >
                <div
                  className={`w-16 h-16 ${event.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Calendar className="w-8 h-8" />
                </div>
                <h3 className={`text-lg font-bold ${theme.primaryDark} mb-2`}>
                  {event.title}
                </h3>
                <p className="text-gray-600 mb-2">{event.date}</p>
                <span
                  className={`inline-block px-3 py-1 ${event.color} rounded-full text-sm font-medium`}
                >
                  {event.type}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Wall */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Follow Us on Social Media
            </h2>
            <p className="text-gray-600 text-lg">
              Connect with us for daily updates and behind-the-scenes content
            </p>
          </motion.div>

          <div className="flex justify-center gap-8">
            {[
              {
                platform: "Instagram",
                icon: "📸",
                followers: "2.5K",
                color: "bg-pink-100 text-pink-600",
              },
              {
                platform: "Facebook",
                icon: "👥",
                followers: "3.8K",
                color: "bg-blue-100 text-blue-600",
              },
              {
                platform: "YouTube",
                icon: "📹",
                followers: "1.2K",
                color: "bg-red-100 text-red-600",
              },
            ].map((social, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg text-center cursor-pointer"
              >
                <div
                  className={`w-16 h-16 ${social.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <span className="text-2xl">{social.icon}</span>
                </div>
                <h3 className={`font-bold ${theme.primaryDark} mb-1`}>
                  {social.platform}
                </h3>
                <p className="text-gray-600 text-sm">
                  {social.followers} followers
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Newsroom;
