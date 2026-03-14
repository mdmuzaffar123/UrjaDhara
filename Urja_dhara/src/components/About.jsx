import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapLocationDot, faClipboardList, faUsers, faCheckCircle, faBullhorn, faChartBar, faHandshake, faLeaf } from '@fortawesome/free-solid-svg-icons';

const About = () => {
  const features = [
    {
      icon: faMapLocationDot,
      title: 'Location-Based Reporting',
      description: 'Find your area and report infrastructure issues directly from your village or district.',
    },
    {
      icon: faClipboardList,
      title: 'Track Issues',
      description: 'Keep updated on the status of submitted reports and government responses in real-time.',
    },
    {
      icon: faUsers,
      title: 'Community Support',
      description: 'Connect with other rural residents and amplify your voice through collective reporting.',
    },
    {
      icon: faCheckCircle,
      title: 'Verified Reports',
      description: 'All reports are verified and escalated to appropriate government authorities.',
    },
    {
      icon: faBullhorn,
      title: 'Direct Communication',
      description: 'Communicate directly with government officials responsible for infrastructure development.',
    },
    {
      icon: faChartBar,
      title: 'Progress Analytics',
      description: 'View detailed analytics and progress reports on infrastructure development in your area.',
    },
    {
      icon: faHandshake,
      title: 'Accountability',
      description: 'Ensure transparency and accountability in rural development projects and government work.',
    },
    {
      icon: faLeaf,
      title: 'Sustainable Growth',
      description: 'Support sustainable and eco-friendly infrastructure development for rural communities.',
    },
  ];

  const benefits = [
    {
      number: '01',
      title: 'For Citizens',
      points: [
        'Easy platform to report infrastructure issues',
        'Real-time tracking of problem resolution',
        'Direct access to government officials',
        'Collective voice for rural development',
      ],
    },
    {
      number: '02',
      title: 'For Government',
      points: [
        'Direct feedback from rural communities',
        'Systematic issue management',
        'Data-driven decision making',
        'Improved service delivery',
      ],
    },
    {
      number: '03',
      title: 'For Society',
      points: [
        'Accelerated rural development',
        'Better infrastructure quality',
        'Community empowerment',
        'Sustainable growth',
      ],
    },
  ];

  return (
    <div className="w-full" style={{ backgroundColor: '#dcfce7' }}>
      {/* Hero Section */}
      <div className="bg-linear-to-r from-green-500 to-green-500 text-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-2 sm:px-6 lg:px-2">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">About UrjaDhara</h1>
          <p className="text-lg sm:text-xl text-green-50">
            Empowering rural communities through transparent infrastructure development
          </p>
        </div>
      </div>

      {/* Why This Website Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">Why UrjaDhara?</h2>
            <p className="text-gray-600 text-lg mb-4 leading-relaxed">
              Rural infrastructure is the backbone of agricultural development and improved living standards. 
              However, many villages struggle with inadequate roads, water systems, electricity, and basic services.
            </p>
            <p className="text-gray-600 text-lg mb-4 leading-relaxed">
              <strong>The Problem:</strong> Rural communities often lack a direct channel to report issues and track 
              their resolution. Government resources are limited, and issues may go unnoticed for years.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              <strong>Our Solution:</strong> UrjaDhara provides a transparent, user-friendly platform where citizens 
              can report infrastructure problems, track their resolution, and hold authorities accountable.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="rounded-lg p-8 border-4 border-green-200" style={{ backgroundColor: '#f0f9f0' }}>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white shrink-0">
                    💡
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Innovation</h3>
                    <p className="text-gray-600 text-sm">Technology meets rural development</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white shrink-0">
                    🤝
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Transparency</h3>
                    <p className="text-gray-600 text-sm">Open communication between government and citizens</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white shrink-0">
                    ⚡
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Action</h3>
                    <p className="text-gray-600 text-sm">Swift responses to reported issues</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What We Do Section */}
      <div className="py-12 sm:py-16" style={{ backgroundColor: '#dcfce7' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">What We Do</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              UrjaDhara simplifies the process of reporting and tracking rural infrastructure issues
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg p-6 shadow-md hover:shadow-lg transition" style={{ backgroundColor: '#f0f9f0' }}>
              <div className="rounded-full flex items-center justify-center mb-4" style={{ width: '48px', height: '48px', backgroundColor: '#e0f7e0' }}>
                <FontAwesomeIcon icon={faMapLocationDot} className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Report Issues</h3>
              <p className="text-gray-600">
                Citizens can easily report infrastructure problems in their area with detailed descriptions, 
                photos, and location information.
              </p>
            </div>

            <div className="rounded-lg p-6 shadow-md hover:shadow-lg transition" style={{ backgroundColor: '#f0f9f0' }}>
              <div className="rounded-full flex items-center justify-center mb-4" style={{ width: '48px', height: '48px', backgroundColor: '#e0f7e0' }}>
                <FontAwesomeIcon icon={faChartBar} className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Track Progress</h3>
              <p className="text-gray-600">
                Monitor the real-time status of reported issues and see how government authorities 
                are addressing them.
              </p>
            </div>

            <div className="rounded-lg p-6 shadow-md hover:shadow-lg transition" style={{ backgroundColor: '#f0f9f0' }}>
              <div className="rounded-full flex items-center justify-center mb-4" style={{ width: '48px', height: '48px', backgroundColor: '#e0f7e0' }}>
                <FontAwesomeIcon icon={faUsers} className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Community Engagement</h3>
              <p className="text-gray-600">
                Connect with other residents in your area, discuss issues, and collectively 
                amplify your voice for change.
              </p>
            </div>

            <div className="rounded-lg p-6 shadow-md hover:shadow-lg transition" style={{ backgroundColor: '#f0f9f0' }}>
              <div className="rounded-full flex items-center justify-center mb-4" style={{ width: '48px', height: '48px', backgroundColor: '#e0f7e0' }}>
                <FontAwesomeIcon icon={faBullhorn} className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Government Connection</h3>
              <p className="text-gray-600">
                Direct communication channel with relevant government agencies and officials 
                responsible for infrastructure development.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Our Features</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Comprehensive tools designed specifically for rural infrastructure reporting and tracking
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-lg p-6 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 border-t-4 border-green-600"
              style={{ backgroundColor: '#f0f9f0' }}
            >
              <div className="rounded-lg flex items-center justify-center mb-4" style={{ width: '48px', height: '48px', backgroundColor: '#e0f7e0' }}>
                <FontAwesomeIcon icon={feature.icon} className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Who Benefits Section */}
      <div className="py-12 sm:py-16" style={{ backgroundColor: '#dcfce7' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Who Benefits?</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              UrjaDhara is designed to benefit all stakeholders in rural development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="rounded-lg p-8 shadow-md hover:shadow-lg transition" style={{ backgroundColor: '#f0f9f0' }}>
                <div className="text-5xl font-bold text-green-600 mb-4">{benefit.number}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">{benefit.title}</h3>
                <ul className="space-y-3">
                  {benefit.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <FontAwesomeIcon icon={faCheckCircle} className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                      <span className="text-gray-600">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-linear-to-r from-green-600 to-green-500 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-lg text-green-50 mb-8">
            Join thousands of rural citizens empowering their communities
          </p>
          <button className="bg-white text-green-600 font-bold py-3 px-8 rounded-lg hover:bg-green-50 transition inline-block">
            Get Started Today
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
