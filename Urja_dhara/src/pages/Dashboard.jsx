import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import About from '../components/About';

const Dashboard = () => {
  const [searchInput, setSearchInput] = useState('');

  const handleSearch = () => {
    if (searchInput.trim() === '') {
      alert('Please enter a village, block or district name');
      return;
    }
    // Add search functionality here
    console.log('Search for:', searchInput);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="w-full bg-linear-to-b to-green-100 py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8" style={{ backgroundImage: 'linear-gradient(to bottom, #519A66, #519A66, #dcfce7)' }}>
        <div className="text-center max-w-3xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4">
            Empowering Rural
          </h1>
          
          {/* Subheading with custom color */}
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8" style={{ color: '#F5C857' }}>
            Infrastructure
          </h2>
          
          {/* Description */}
          <p className="text-lg sm:text-xl text-white mb-12 leading-relaxed">
            Find your area, check local infrastructure status, and report issues
            <br />
            directly to government authorities.
          </p>
          
          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto hover-search-group">
            <div className="flex-1 flex items-center bg-white rounded-full shadow-lg overflow-hidden transition-all duration-300 group hover:shadow-2xl hover:ring-2 hover:ring-green-400">
              <FontAwesomeIcon icon={faSearch} className="text-gray-400 ml-6 group-hover:text-green-600 transition-colors" />
              <input
                type="text"
                placeholder="Enter village, block or district name..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="flex-1 px-6 py-4 text-gray-700 placeholder-gray-500 outline-none"
              />
            </div>
            <button
              onClick={handleSearch}
              className="text-white font-bold py-4 px-8 rounded-full transition duration-300 ease-in-out whitespace-nowrap shadow-lg hover:shadow-2xl transform hover:scale-105"
              style={{ backgroundColor: '#519A66' }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#457a52'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#519A66'}
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* About Section */}
      <About />
    </div>
  );
};

export default Dashboard;
