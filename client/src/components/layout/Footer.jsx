import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faGraduationCap, 
  faEnvelope, 
  faPhone,
  faMapMarkerAlt 
} from '@fortawesome/free-solid-svg-icons';
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faYoutube,
  faLinkedinIn,
  faTelegram,
  faDiscord,
  faWhatsapp
} from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/programs', label: 'Programs' },
    { path: '/roadmap', label: 'Roadmap' },
    { path: '/forum', label: 'Forum' },
    { path: '/about', label: 'About Us' },
    { path: '/documentaries', label: 'Documentaries' }
  ];

  const socialLinks = [
    { icon: faFacebookF, url: 'https://facebook.com', label: 'Facebook' },
    { icon: faTwitter, url: 'https://twitter.com', label: 'Twitter' },
    { icon: faInstagram, url: 'https://instagram.com', label: 'Instagram' },
    { icon: faYoutube, url: 'https://youtube.com', label: 'YouTube' },
    { icon: faLinkedinIn, url: 'https://linkedin.com', label: 'LinkedIn' }
  ];

  const communityLinks = [
    { icon: faTelegram, url: 'https://t.me/example', label: 'Telegram Group' },
    { icon: faDiscord, url: 'https://discord.gg/example', label: 'Discord Server' },
    { icon: faWhatsapp, url: 'https://chat.whatsapp.com/example', label: 'WhatsApp Group' }
  ];

  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <FontAwesomeIcon icon={faGraduationCap} className="text-2xl text-primary-400" />
              <div className="flex flex-col">
                <span className="font-bold text-lg">Online Learning</span>
                <span className="text-sm text-gray-300">Platform</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Platform pembelajaran online gratis yang menyediakan berbagai program dan 
              materi untuk mengembangkan kemampuan digital dan programming.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-gray-700 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors duration-200"
                  aria-label={social.label}
                >
                  <FontAwesomeIcon icon={social.icon} className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path}
                    className="text-gray-300 hover:text-primary-400 text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Join Community</h3>
            <div className="space-y-3">
              {communityLinks.map((community, index) => (
                <a
                  key={index}
                  href={community.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-gray-300 hover:text-primary-400 text-sm transition-colors duration-200"
                >
                  <FontAwesomeIcon icon={community.icon} className="w-4 h-4" />
                  <span>{community.label}</span>
                </a>
              ))}
            </div>
            <div className="mt-6">
              <h4 className="font-medium text-sm mb-2">Newsletter</h4>
              <p className="text-gray-400 text-xs mb-3">Get updates about new programs</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-700 text-white text-sm rounded-l-lg border border-gray-600 focus:border-primary-500 focus:outline-none"
                />
                <button className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm rounded-r-lg transition-colors duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <FontAwesomeIcon icon={faEnvelope} className="text-primary-400 mt-1 w-4 h-4" />
                <div>
                  <p className="text-gray-300 text-sm">bebleblablibub@gmail.com</p>
                  <p className="text-gray-400 text-xs">Email us anytime</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <FontAwesomeIcon icon={faPhone} className="text-primary-400 mt-1 w-4 h-4" />
                <div>
                  <p className="text-gray-300 text-sm">085822112870</p>
                  <p className="text-gray-400 text-xs">WhatsApp available</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-primary-400 mt-1 w-4 h-4" />
                <div>
                  <p className="text-gray-300 text-sm">Indonesia</p>
                  <p className="text-gray-400 text-xs">Serving learners worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Online Learning Website. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200">
              Terms of Service
            </Link>
            <Link to="/contact" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
