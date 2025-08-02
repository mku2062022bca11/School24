import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  User,
  MessageSquare,
  QrCode,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const GetInTouch = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    preferredTime: "",
    campusVisit: "no",
  });

  const contactInfo = [
    {
      title: "Principal's Office",
      phone: "+91 80-2345-6789",
      email: "principal@futurecbse.edu.in",
      icon: User,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Admission Office",
      phone: "+91 80-2345-6790",
      email: "admissions@futurecbse.edu.in",
      icon: Phone,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Academic Office",
      phone: "+91 80-2345-6791",
      email: "academics@futurecbse.edu.in",
      icon: Mail,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Transport Coordinator",
      phone: "+91 80-2345-6792",
      email: "transport@futurecbse.edu.in",
      icon: MapPin,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const officeHours = [
    { day: "Monday - Friday", hours: "8:00 AM - 5:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 2:00 PM" },
    { day: "Sunday", hours: "Closed (Emergency contact available)" },
  ];

  const qrCodes = [
    {
      title: "School Mobile App",
      description: "Quick access to all services",
      code: "📱",
    },
    {
      title: "Virtual Campus Tour",
      description: "360-degree facility walkthrough",
      code: "🏫",
    },
    {
      title: "Admission Brochure",
      description: "Comprehensive school information",
      code: "📚",
    },
    {
      title: "Fee Structure PDF",
      description: "Detailed payment information",
      code: "💰",
    },
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission logic here
  };

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-blue-100"></div>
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
              Get In Touch
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're here to help and answer any questions you might have. Reach
              out to us anytime!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <h2 className={`text-3xl font-bold ${theme.primaryDark} mb-6`}>
                  Send us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className={`w-full p-3 border border-gray-300 rounded-lg focus:ring-2 ${theme.focusRing} focus:border-transparent transition-colors duration-300`}
                        placeholder="Enter your complete name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className={`w-full p-3 border border-gray-300 rounded-lg focus:ring-2 ${theme.focusRing} focus:border-transparent transition-colors duration-300`}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full p-3 border border-gray-300 rounded-lg focus:ring-2 ${theme.focusRing} focus:border-transparent transition-colors duration-300`}
                        placeholder="+91 12345 67890"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Contact Time
                      </label>
                      <select
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className={`w-full p-3 border border-gray-300 rounded-lg focus:ring-2 ${theme.focusRing} focus:border-transparent transition-colors duration-300`}
                      >
                        <option value="">Select time</option>
                        <option value="morning">Morning</option>
                        <option value="afternoon">Afternoon</option>
                        <option value="evening">Evening</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className={`w-full p-3 border border-gray-300 rounded-lg focus:ring-2 ${theme.focusRing} focus:border-transparent transition-colors duration-300`}
                      placeholder="Purpose of your inquiry"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className={`w-full p-3 border border-gray-300 rounded-lg focus:ring-2 ${theme.focusRing} focus:border-transparent transition-colors duration-300`}
                      placeholder="Detailed message or query"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Interested in Campus Visit?
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="campusVisit"
                          value="yes"
                          checked={formData.campusVisit === "yes"}
                          onChange={handleInputChange}
                          className={`mr-2 text-blue-600 focus:ring-2 ${theme.focusRing}`}
                        />
                        Yes
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="campusVisit"
                          value="no"
                          checked={formData.campusVisit === "no"}
                          onChange={handleInputChange}
                          className={`mr-2 text-blue-600 focus:ring-2 ${theme.focusRing}`}
                        />
                        No
                      </label>
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full ${theme.bgPrimary} text-white py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:opacity-90 flex items-center justify-center gap-3`}
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Contact Information & Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* School Address */}
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Visit Our Campus</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-white/80 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">OB365 School</p>
                      <p className="text-white/90 text-sm leading-relaxed">
                        123 Education Excellence Road
                        <br />
                        Knowledge Park, Learning District
                        <br />
                        Bangalore, Karnataka - 560001
                        <br />
                        India
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="w-6 h-6 text-white/80" />
                    <p className="text-white/90">+91 80-2345-6789</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="w-6 h-6 text-white/80" />
                    <p className="text-white/90">info@futurecbse.edu.in</p>
                  </div>
                </div>
              </div>

              {/* Interactive Map Placeholder */}
              <div className="bg-gray-100 rounded-2xl p-8 text-center">
                <MapPin className={`w-16 h-16 ${theme.primary} mx-auto mb-4`} />
                <h3 className={`text-xl font-bold ${theme.primaryDark} mb-2`}>
                  Interactive Map
                </h3>
                <p className="text-gray-600 mb-4">
                  Click to view our location on Google Maps with navigation
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`${theme.bgPrimary} text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity duration-300`}
                >
                  Open in Maps
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Directory */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Contact Directory
            </h2>
            <p className="text-gray-600 text-lg">
              Direct lines to specific departments
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg text-center border border-gray-100 group cursor-pointer"
              >
                <div
                  className={`w-16 h-16 ${contact.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <contact.icon className="w-8 h-8" />
                </div>
                <h3 className={`text-lg font-bold ${theme.primaryDark} mb-3`}>
                  {contact.title}
                </h3>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">{contact.phone}</p>
                  <p className="text-sm text-gray-600">{contact.email}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Office Hours */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Office Hours
            </h2>
            <p className="text-gray-600 text-lg">When you can reach us</p>
          </motion.div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8">
            <div className="flex items-center justify-center mb-8">
              <Clock className={`w-12 h-12 ${theme.primary} mr-4`} />
              <h3 className={`text-2xl font-bold ${theme.primaryDark}`}>
                Operating Hours
              </h3>
            </div>

            <div className="space-y-4">
              {officeHours.map((schedule, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex justify-between items-center bg-white rounded-lg p-4 shadow-sm"
                >
                  <span className={`font-semibold ${theme.primaryDark}`}>
                    {schedule.day}
                  </span>
                  <span className="text-gray-600">{schedule.hours}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QR Codes & Downloads */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${theme.primaryDark} mb-4`}>
              Quick Access
            </h2>
            <p className="text-gray-600 text-lg">
              QR codes and downloads for instant access
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {qrCodes.map((qr, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg text-center border border-gray-100 group cursor-pointer"
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {qr.code}
                </div>
                <h3 className={`text-lg font-bold ${theme.primaryDark} mb-2`}>
                  {qr.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{qr.description}</p>
                <div className="w-24 h-24 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <QrCode className={`w-12 h-12 ${theme.primary}`} />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`text-sm ${theme.primary} font-medium hover:underline`}
                >
                  Scan QR Code
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-20 bg-red-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-red-800 mb-4">
              Emergency Contact
            </h2>
            <p className="text-red-600 mb-6">
              For urgent matters outside office hours
            </p>
            <div className="bg-white rounded-xl p-6 shadow-lg inline-block">
              <Phone className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-red-800">+91 98765 43210</p>
              <p className="text-sm text-red-600">
                Available 24/7 for emergencies
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default GetInTouch;
