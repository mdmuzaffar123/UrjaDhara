import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLanguage, faBars, faTimes, faLeaf } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import Language from './Language';


const Navbar = () => {
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const { t } = useLanguage();

  const handleAuthClick = () => {
    setIsSignupOpen(true);
  };

  const handleSignupClose = () => {
    setIsSignupOpen(false);
  };

  const handleLoginClick = () => {
    setIsSignupOpen(false);
    setIsLoginOpen(true);
  };

  const handleLoginClose = () => {
    setIsLoginOpen(false);
  };

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <nav className="shadow-md border border-gray-300" style={{ backgroundColor: '#BFC9D1' }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left Side - Hamburger Menu and Logo and Brand Name */}
            <div className="flex mr-16 space-x-3">
              {/* Hamburger Menu Button */}
              <button
                onClick={handleMenuToggle}
                className="text-green-600 hover:text-green-700 transition duration-300 focus:outline-none bg-transparent border-0 p-0"
                aria-label="Toggle Menu"
              >
                <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} className="w-10 h-10" />
              </button>

              {/* Green Leaf Logo */}
              <div className="bg-green-600 p-2 rounded-lg">
                <FontAwesomeIcon icon={faLeaf} className="w-6 h-6 text-white" />
              </div>

              {/* Brand Name */}
              <div className="flex items-baseline">
                <span className="text-4xl font-bold text-green-600">Urja</span>
                <span className="text-4xl font-bold text-white ml-1" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}>
                  Dhara
                </span>
              </div>
            </div>

            {/* Right Side - Language and Login Button */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsLanguageOpen(true)}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faLanguage} />
                {t('navbar.language')}
              </button>
              <button
                onClick={handleAuthClick}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
              >
                {t('navbar.login')}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Dropdown Menu */}
      {isMenuOpen && (
        <div className="bg-white shadow-md border-b border-gray-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col space-y-3">
              <Link to="/" className="text-gray-700 hover:text-green-600 font-semibold transition duration-300">
                {t('navbar.home')}
              </Link>
              <Link to="/dashboard" className="text-gray-700 hover:text-green-600 font-semibold transition duration-300">
                {t('navbar.dashboard')}
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-green-600 font-semibold transition duration-300">
                {t('navbar.about')}
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-green-600 font-semibold transition duration-300">
                {t('navbar.contact')}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {isSignupOpen && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 w-96">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">{t('auth.signup')}</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  {t('auth.fullName')}
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  placeholder={t('auth.enterName')}
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  {t('auth.email')}
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  placeholder={t('auth.enterEmail')}
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  {t('auth.password')}
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  placeholder={t('auth.enterPassword')}
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  {t('auth.confirmPassword')}
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  placeholder={t('auth.confirmYourPassword')}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-linear-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-2 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
              >
                {t('auth.signup')}
              </button>
              <p className="text-center text-gray-600 text-sm">
                {t('auth.alreadyHaveAccount')}{' '}
                <button
                  type="button"
                  onClick={handleLoginClick}
                  className="text-green-600 font-semibold hover:text-green-700 transition"
                >
                  {t('auth.login')}
                </button>
              </p>
            </form>
            <button
              onClick={handleSignupClose}
              className="mt-4 w-full bg-linear-to-r from-gray-200 to-gray-300 hover:from-gray-300 hover:to-gray-400 text-gray-800 font-semibold py-2 rounded-lg transition duration-300 hover:shadow-md"
            >
              {t('auth.close')}
            </button>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 w-96">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">{t('auth.login')}</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  {t('auth.email')}
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  placeholder={t('auth.enterEmail')}
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  {t('auth.password')}
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  placeholder={t('auth.enterPassword')}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-linear-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-2 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
              >
                {t('auth.login')}
              </button>
              <p className="text-center text-gray-600 text-sm">
                {t('auth.noAccount')}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setIsLoginOpen(false);
                    setIsSignupOpen(true);
                  }}
                  className="text-green-600 font-semibold hover:text-green-700 transition"
                >
                  {t('auth.signup')}
                </button>
              </p>
            </form>
            <button
              onClick={handleLoginClose}
              className="mt-4 w-full bg-linear-to-r from-gray-200 to-gray-300 hover:from-gray-300 hover:to-gray-400 text-gray-800 font-semibold py-2 rounded-lg transition duration-300 hover:shadow-md"
            >
              {t('auth.close')}
            </button>
          </div>
        </div>
      )}

      {/* Language Modal */}
      <Language isOpen={isLanguageOpen} onClose={() => setIsLanguageOpen(false)} />
    </>
  );
};

export default Navbar;
