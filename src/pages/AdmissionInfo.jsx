import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Download, Award, HelpCircle, ChevronDown, FileText, Users, CreditCard } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const AdmissionInfo = () => {
  const { theme } = useTheme();
  const [showModal, setShowModal] = useState(false);
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const timeline = [
    { phase: "Inquiry", month: "January", description: "Visit our campus and meet our counselors", icon: "❓", status: "active" },
    { phase: "Campus Visit", month: "February", description: "Guided tours and interaction sessions", icon: "🏫", status: "upcoming" },
    { phase: "Application", month: "March", description: "Submit completed forms with documents", icon: "📝", status: "upcoming" },
    { phase: "Interview", month: "April", description: "Student and parent interaction", icon: "👥", status: "upcoming" },
    { phase: "Admission", month: "May", description: "Final confirmation and fee payment", icon: "🎉", status: "upcoming" }
  ];

  const scholarships = [
    {
      title: "Merit Scholarship",
      percentage: "Up to 50%",
      description: "Fee waiver for academic excellence",
      gradient: "from-blue-400 to-blue-600",
      icon: "🏆"
    },
    {
      title: "Sports Scholarship",
      percentage: "Up to 30%",
      description: "Fee waiver for sporting achievements",
      gradient: "from-green-400 to-green-600",
      icon: "⚽"
    },
    {
      title: "Need-based Aid",
      percentage: "Up to 40%",
      description: "Fee waiver for economically disadvantaged",
      gradient: "from-purple-400 to-purple-600",
      icon: "🤝"
    },
    {
      title: "Sibling Discount",
      percentage: "10%",
      description: "Discount for second child onwards",
      gradient: "from-pink-400 to-pink-600",
      icon: "👨‍👩‍👧‍👦"
    }
  ];

  const faqs = [
    {
      question: "What is the student-teacher ratio?",
      answer: "We maintain a 15:1 ratio for personalized attention to ensure every student receives individual care and guidance."
    },
    {
      question: "Are extra-curricular activities mandatory?",
      answer: "Yes, we believe in holistic development. Students participate in various activities including sports, arts, and clubs."
    },
    {
      question: "What is the school timing?",
      answer: "8:00 AM to 3:30 PM with extended hours for activities. We also offer after-school care until 5:30 PM."
    },
    {
      question: "What documents are required for admission?",
      answer: "Birth certificate, previous school records, transfer certificate, medical certificate, photographs, and parent ID proof."
    }
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-100"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className={`text-5xl md:text-6xl font-bold ${theme.primaryDark} mb-6`}>
              Admission Information
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our family of learners and embark on a journey of academic excellence and personal growth
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sticky Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Admission Timeline</h2>
            <p className="text-gray-600 text-lg">Your journey to joining our school</p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-green-200 to-blue-200"></div>
            
            {timeline.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex items-center mb-12"
              >
                <div className="flex-1 text-right pr-8">
                  <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center justify-end gap-3 mb-2">
                      <div>
                        <h3 className={`text-xl font-bold ${theme.primaryDark}`}>{step.phase}</h3>
                        <p className={`text-sm ${theme.primary} font-medium`}>{step.month}</p>
                      </div>
                      <span className="text-3xl">{step.icon}</span>
                    </div>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
                
                <div className={`absolute left-1/2 transform -translate-x-1/2 w-8 h-8 ${
                  step.status === 'active' ? theme.bgPrimary : 'bg-gray-300'
                } rounded-full border-4 border-white shadow-lg flex items-center justify-center`}>
                  {step.status === 'active' && <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>}
                </div>
                
                <div className="flex-1 pl-8">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <Calendar className={`w-6 h-6 ${theme.primary} mb-2`} />
                    <p className="text-sm text-gray-600">
                      {step.status === 'active' ? 'Currently Active' : 'Coming Soon'}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Download Resources</h2>
            <p className="text-gray-600 text-lg">Get all the information you need</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "School Prospectus", description: "Complete guide to our school", icon: FileText, size: "2.5 MB" },
              { title: "Fee Structure", description: "Detailed fee breakdown", icon: CreditCard, size: "1.2 MB" },
              { title: "Application Form", description: "Admission application", icon: Users, size: "800 KB" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center group cursor-pointer"
              >
                <item.icon className={`w-12 h-12 ${theme.primary} mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`} />
                <h3 className={`text-xl font-bold ${theme.primaryDark} mb-2`}>{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <p className="text-sm text-gray-500 mb-4">File size: {item.size}</p>
                <button className={`${theme.bgPrimary} hover:opacity-90 text-white px-6 py-2 rounded-full transition-all duration-300 flex items-center gap-2 mx-auto`}>
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scholarships Slider */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Scholarships Available</h2>
            <p className="text-gray-600 text-lg">Financial assistance for deserving students</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {scholarships.map((scholarship, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${scholarship.gradient}`}></div>
                <div className="relative p-6 text-white">
                  <div className="text-4xl mb-4 text-center">{scholarship.icon}</div>
                  <h3 className="text-xl font-bold mb-2 text-center">{scholarship.title}</h3>
                  <div className="text-3xl font-bold text-center mb-2">{scholarship.percentage}</div>
                  <p className="text-center text-white/90 text-sm">{scholarship.description}</p>
                </div>
                <div className="absolute inset-0 border-2 border-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>Frequently Asked Questions</h2>
            <p className="text-gray-600 text-lg">Get answers to common queries</p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300"
                >
                  <div className="flex items-center gap-4">
                    <HelpCircle className={`w-6 h-6 ${theme.primary}`} />
                    <span className={`font-semibold ${theme.primaryDark}`}>{faq.question}</span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transform transition-transform duration-300 ${
                    expandedFAQ === index ? 'rotate-180' : ''
                  }`} />
                </button>
                {expandedFAQ === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-gray-600 pl-10">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Join Our School?</h2>
            <p className="text-xl text-white/90 mb-8">
              Take the first step towards your child's bright future
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowModal(true)}
                className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                Apply Now
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/30 transition-colors duration-300"
              >
                Schedule Campus Visit
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full"
          >
            <h3 className={`text-2xl font-bold ${theme.primaryDark} mb-4`}>Application Form</h3>
            <p className="text-gray-600 mb-6">Please fill out the form to begin your admission process.</p>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Student Name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="email"
                placeholder="Parent Email"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>Select Grade</option>
                <option>Grade 1-5</option>
                <option>Grade 6-8</option>
                <option>Grade 9-12</option>
              </select>
            </div>
            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setShowModal(false)}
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

export default AdmissionInfo;