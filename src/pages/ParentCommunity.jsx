import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  MessageCircle,
  Heart,
  Download,
  Star,
  Calendar,
  FileText,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const ParentCommunity = () => {
  const { theme } = useTheme();
  const [selectedRating, setSelectedRating] = useState(0);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);

  const portalFeatures = [
    {
      title: "Academic Progress",
      description: "Real-time access to grades and reports",
      icon: "📊",
    },
    {
      title: "Attendance Tracking",
      description: "Daily attendance with time stamps",
      icon: "📅",
    },
    {
      title: "Fee Management",
      description: "Online payment and receipt generation",
      icon: "💳",
    },
    {
      title: "Communication",
      description: "Direct messaging with teachers",
      icon: "💬",
    },
    {
      title: "Calendar",
      description: "School events and important dates",
      icon: "📆",
    },
    {
      title: "Transport Tracking",
      description: "Live bus location and ETA",
      icon: "🚌",
    },
  ];

  const testimonials = [
    {
      name: "Mrs. Anitha Reddy",
      role: "Parent of Grade 7 student",
      message:
        "OB365 School has transformed my child's learning experience. The teachers are dedicated, and the digital tools make education engaging and effective.",
      rating: 5,
      image:
        "./Parent/ParentImg1.jpeg",
    },
    {
      name: "Mr. Raj Kumar",
      role: "Parent of Grade 10 student",
      message:
        "The school's focus on moral values alongside academic excellence makes it stand out. My daughter has grown into a confident and responsible individual.",
      rating: 5,
      image:
        "./Parent/ParentImg2.jpeg",
    },
    {
      name: "Dr. Priya Sharma",
      role: "Parent of Grade 5 student",
      message:
        "The innovative teaching methods and caring environment have helped my son develop both academically and personally. Highly recommended!",
      rating: 5,
      image:
        "./Parent/ParentImg3.jpeg",
    },
  ];

  const communityProjects = [
    {
      title: "Swachh Bharat Mission",
      description: "Monthly cleanliness drives in local areas",
      impact: "500+ volunteers participated",
      image:
        "./Parent/ParentImg4.jpeg",
      icon: "🧹",
    },
    {
      title: "Tree Plantation Drive",
      description: "5000+ trees planted in the past year",
      impact: "Contributing to a greener environment",
      image:
        "./Parent/ParentImg5.jpeg",
      icon: "🌳",
    },
    {
      title: "Digital Literacy Program",
      description: "Teaching elderly community members",
      impact: "200+ seniors trained",
      image:
        "./Parent/ParentImg6.jpeg",
      icon: "💻",
    },
    {
      title: "Food Distribution",
      description: "Supporting underprivileged families",
      impact: "1000+ families helped monthly",
      image:
        "./Parent/ParentImg7.jpeg",
      icon: "🍽️",
    },
  ];

  const circulars = [
    {
      title: "Annual Sports Day - March 15",
      category: "Event",
      date: "2024-03-01",
      type: "pdf",
    },
    {
      title: "Term Exam Schedule",
      category: "Academic",
      date: "2024-02-28",
      type: "pdf",
    },
    {
      title: "Health Check-up Camp",
      category: "Health",
      date: "2024-02-25",
      type: "pdf",
    },
    {
      title: "Parent-Teacher Meeting",
      category: "Meeting",
      date: "2024-02-20",
      type: "pdf",
    },
    {
      title: "Summer Vacation Notice",
      category: "Holiday",
      date: "2024-02-15",
      type: "pdf",
    },
  ];

  const emojiRatings = [
    { emoji: "😢", label: "Very Poor", value: 1 },
    { emoji: "😕", label: "Poor", value: 2 },
    { emoji: "😐", label: "Average", value: 3 },
    { emoji: "😊", label: "Good", value: 4 },
    { emoji: "😄", label: "Excellent", value: 5 },
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-purple-100"></div>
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
              Parent & Community
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Building strong partnerships between school, families, and
              community for holistic child development
            </p>
          </motion.div>
        </div>
      </section>

      {/* Parent Portal */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Parent Portal Features
            </h2>
            <p className="text-gray-600 text-lg">
              Stay connected with your child's educational journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portalFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center group cursor-pointer"
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className={`text-lg font-bold ${theme.primaryDark} mb-2`}>
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-2xl p-8 text-white">
                <div className="text-center mb-6">
                  <Users className="w-16 h-16 text-white/80 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">
                    Parent Portal Access
                  </h3>
                  <p className="text-white/80">
                    Secure login for parents and guardians
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Real-time Updates</h4>
                    <p className="text-sm text-white/80">
                      Get instant notifications about your child's activities
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Easy Communication</h4>
                    <p className="text-sm text-white/80">
                      Direct messaging with teachers and staff
                    </p>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-white text-indigo-600 py-3 rounded-lg font-semibold mt-6 hover:bg-gray-100 transition-colors duration-300"
                >
                  Access Portal
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Parent Testimonials */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              What Parents Say
            </h2>
            <p className="text-gray-600 text-lg">
              Hear from our school community
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className={`font-bold ${theme.primaryDark}`}>
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < testimonial.rating
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>

                <blockquote className="text-gray-700 italic">
                  "{testimonial.message}"
                </blockquote>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Engagement */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Community Engagement
            </h2>
            <p className="text-gray-600 text-lg">
              Making a positive impact beyond our campus
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {communityProjects.map((project, index) => (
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
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 text-3xl bg-white/90 rounded-full p-2 backdrop-blur-sm">
                    {project.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3
                    className={`text-2xl font-bold ${theme.primaryDark} mb-3`}
                  >
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div
                    className={`inline-block px-4 py-2 ${theme.bgPrimaryLight} ${theme.primary} rounded-full text-sm font-medium`}
                  >
                    {project.impact}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feedback System */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-teal-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Your Feedback Matters
            </h2>
            <p className="text-gray-600 text-lg">
              Help us improve by sharing your thoughts
            </p>
          </motion.div>

          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <div className="text-center mb-8">
              <MessageCircle
                className={`w-12 h-12 ${theme.primary} mx-auto mb-4`}
              />
              <h3 className={`text-2xl font-bold ${theme.primaryDark} mb-2`}>
                Rate Our Services
              </h3>
              <p className="text-gray-600">
                Select an emoji to rate your experience
              </p>
            </div>

            <div className="flex justify-center gap-4 mb-8">
              {emojiRatings.map((rating) => (
                <motion.button
                  key={rating.value}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedRating(rating.value)}
                  className={`text-4xl p-4 rounded-full transition-all duration-300 ${
                    selectedRating === rating.value
                      ? `${theme.bgPrimary} shadow-lg`
                      : "hover:bg-gray-100"
                  }`}
                  title={rating.label}
                >
                  {rating.emoji}
                </motion.button>
              ))}
            </div>

            {selectedRating > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <p className={`text-lg font-medium ${theme.primary} mb-4`}>
                  Thank you for rating us{" "}
                  {emojiRatings[selectedRating - 1].label}!
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowFeedbackForm(true)}
                  className={`${theme.bgPrimary} text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity duration-300`}
                >
                  Share Detailed Feedback
                </motion.button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Parent Circulars Archive */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Parent Circulars
            </h2>
            <p className="text-gray-600 text-lg">
              Stay updated with the latest announcements
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {circulars.map((circular, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 group cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 ${theme.bgPrimaryLight} ${theme.primary} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`font-bold ${theme.primaryDark} mb-2 group-hover:${theme.primary} transition-colors duration-300`}
                    >
                      {circular.title}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`px-2 py-1 ${theme.bgPrimaryLight} ${theme.primary} rounded text-xs font-medium`}
                      >
                        {circular.category}
                      </span>
                      <span className="text-xs text-gray-500">
                        {circular.date}
                      </span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800 transition-colors duration-300"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feedback Modal */}
      {showFeedbackForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full"
          >
            <h3 className={`text-2xl font-bold ${theme.primaryDark} mb-4`}>
              Share Your Feedback
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Feedback
                </label>
                <textarea
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Share your thoughts..."
                ></textarea>
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setShowFeedbackForm(false)}
                className="flex-1 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-300"
              >
                Cancel
              </button>
              <button
                className={`flex-1 py-3 ${theme.bgPrimary} text-white rounded-lg hover:opacity-90 transition-opacity duration-300`}
              >
                Submit
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ParentCommunity;
