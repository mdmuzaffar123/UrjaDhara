import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faInstagram, faWhatsapp, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { faLeaf } from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
  const socialLinks = [
    {
      icon: faGithub,
      url: 'https://github.com',
      label: 'GitHub',
      color: '#000000',
    },
    {
      icon: faLinkedin,
      url: 'https://linkedin.com',
      label: 'LinkedIn',
      color: '#0077B5',
    },
    {
      icon: faInstagram,
      url: 'https://instagram.com',
      label: 'Instagram',
      color: '#E4405F',
    },
    {
      icon: faWhatsapp,
      url: 'https://whatsapp.com',
      label: 'WhatsApp',
      color: '#25D366',
    },
    {
      icon: faXTwitter,
      url: 'https://x.com',
      label: 'X (Twitter)',
      color: '#000000',
    },
  ];

  return (
    <footer className="bg-linear-to-r from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-green-600 p-2 rounded-lg">
                <FontAwesomeIcon icon={faLeaf} className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">
                  <span className="text-green-400">Urja</span>
                  <span className="text-white">Dhara</span>
                </h3>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Empowering rural infrastructure one village at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-400">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-gray-300 hover:text-white transition">Home</a>
              </li>
              <li>
                <a href="/dashboard" className="text-gray-300 hover:text-white transition">Dashboard</a>
              </li>
              <li>
                <a href="/about" className="text-gray-300 hover:text-white transition">About</a>
              </li>
              <li>
                <a href="/contact" className="text-gray-300 hover:text-white transition">Contact</a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-400">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition">FAQ</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition">Terms of Service</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition">Support</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-400">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-3">
              Subscribe to get updates on rural infrastructure projects.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-gray-700 text-white text-sm rounded-l-lg focus:outline-none focus:bg-gray-600"
              />
              <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm rounded-r-lg transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 py-6">
          {/* Social Media Icons */}
          <div className="flex justify-center items-center gap-6 mb-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
                title={link.label}
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-700 hover:bg-gray-600 transition-all duration-300 transform hover:scale-110">
                  <FontAwesomeIcon
                    icon={link.icon}
                    className="w-6 h-6 text-gray-300 group-hover:text-white transition"
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center text-gray-400 text-sm">
            <p>
              &copy; {new Date().getFullYear()} UrjaDhara. All rights reserved. | Empowering Rural Infrastructure
            </p>
            <p className="mt-2">
              Designed with <span className="text-red-500">❤️</span> for rural communities in India
            </p>
          </div>
        </div>
      </div>

      {/* Floating Action Button for WhatsApp (Mobile) */}
      <div className="fixed bottom-6 right-6 md:hidden">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 flex items-center justify-center rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg transition-all duration-300 transform hover:scale-110"
          title="Chat on WhatsApp"
        >
          <FontAwesomeIcon icon={faWhatsapp} className="w-6 h-6" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
