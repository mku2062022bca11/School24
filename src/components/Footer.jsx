import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Phone, Mail, MapPin } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Footer = () => {
  const { theme, currentTheme, setCurrentTheme } = useTheme();

  const themeColors = [
    { name: "green", color: "bg-green-500", label: "🟢" },
    { name: "blue", color: "bg-blue-500", label: "🔵" },
    { name: "purple", color: "bg-purple-500", label: "🟣" },
    { name: "red", color: "bg-red-500", label: "🔴" },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <GraduationCap className={`h-8 w-8 ${theme.primary}`} />
              <span className="font-bold text-xl">OB365 School</span>
            </div>
            <p className="text-gray-300 text-sm">
              Educating Minds. Inspiring Hearts. Building the leaders of
              tomorrow through innovative learning and moral excellence.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/admission-info"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Admissions
                </a>
              </li>
              <li>
                <a
                  href="/learning-framework"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Academics
                </a>
              </li>
              <li>
                <a
                  href="/school-life"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  School Life
                </a>
              </li>
              <li>
                <a
                  href="/newsroom"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  News & Events
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact Info</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span className="text-gray-300">+91 12345 67890</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span className="text-gray-300">info@futurecbse.edu.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span className="text-gray-300">
                  123 Education Street, Learning City
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Theme Switcher</h3>
            <div className="flex space-x-2">
              {themeColors.map((themeOption) => (
                <motion.button
                  key={themeOption.name}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentTheme(themeOption.name)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-lg ${
                    currentTheme === themeOption.name
                      ? "ring-2 ring-white ring-offset-2 ring-offset-gray-900"
                      : ""
                  }`}
                  title={`Switch to ${themeOption.name} theme`}
                >
                  {themeOption.label}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>
            &copy; 2024 OB365 School. All rights reserved. | Affiliated to CBSE,
            New Delhi
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
