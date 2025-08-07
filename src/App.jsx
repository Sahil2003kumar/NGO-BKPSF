import React, { useState } from 'react';
import { Menu, X, Facebook, Instagram, Twitter, BookOpen, Heart, Users } from 'lucide-react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    reason: ''
  });

  const handleFormSubmit = () => {
    if (formData.name && formData.email && formData.phone && formData.reason) {
      alert("Thanks for joining! We'll reach out soon.");
      setFormData({ name: '', email: '', phone: '', reason: '' });
    } else {
      alert("Please fill in all required fields.");
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const Navigation = () => (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="bg-blue-600 text-white px-3 py-2 rounded-lg font-bold text-xl">
                BKPF
              </div>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => setCurrentPage('home')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentPage === 'home' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-800 hover:text-blue-600'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setCurrentPage('about')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentPage === 'about' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-800 hover:text-blue-600'
              }`}
            >
              About
            </button>
            <button
              onClick={() => setCurrentPage('volunteer')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentPage === 'volunteer' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-800 hover:text-blue-600'
              }`}
            >
              Volunteer
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-800 hover:text-blue-600 p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <button
                onClick={() => {
                  setCurrentPage('home');
                  setIsMenuOpen(false);
                }}
                className={`block px-3 py-2 text-base font-medium w-full text-left transition-colors ${
                  currentPage === 'home' ? 'text-blue-600 bg-blue-50' : 'text-gray-800 hover:text-blue-600'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => {
                  setCurrentPage('about');
                  setIsMenuOpen(false);
                }}
                className={`block px-3 py-2 text-base font-medium w-full text-left transition-colors ${
                  currentPage === 'about' ? 'text-blue-600 bg-blue-50' : 'text-gray-800 hover:text-blue-600'
                }`}
              >
                About
              </button>
              <button
                onClick={() => {
                  setCurrentPage('volunteer');
                  setIsMenuOpen(false);
                }}
                className={`block px-3 py-2 text-base font-medium w-full text-left transition-colors ${
                  currentPage === 'volunteer' ? 'text-blue-600 bg-blue-50' : 'text-gray-800 hover:text-blue-600'
                }`}
              >
                Volunteer
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );

  const Footer = () => (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="bg-blue-600 text-white px-3 py-2 rounded-lg font-bold text-xl inline-block mb-4">
              BKPF
            </div>
            <p className="text-gray-300">
              Basti Ki Pathshala Foundation - Empowering communities through education
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <p className="text-gray-300 mb-2">Email: info@bkpf.org</p>
            <p className="text-gray-300">Phone: +91 98765 43210</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Facebook className="w-6 h-6 text-gray-300 hover:text-blue-400 cursor-pointer transition-colors" />
              <Instagram className="w-6 h-6 text-gray-300 hover:text-pink-400 cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-gray-300 hover:text-blue-400 cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 Basti Ki Pathshala Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );

  const HomePage = () => (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative bg-cover bg-center bg-no-repeat min-h-96 flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Education for Every Child</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Empowering slum communities through learning and hope
          </p>
          <button
            onClick={() => setCurrentPage('volunteer')}
            className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-lg"
          >
            Become a Volunteer
          </button>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-blue-600 mb-4">Our Mission</h2>
              <p className="text-gray-800 text-lg">
                To provide free quality education to underprivileged children in urban slums, ensuring every child has access to learning opportunities that can transform their future.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-blue-600 mb-4">Our Vision</h2>
              <p className="text-gray-800 text-lg">
                An India where every child has equal access to learning, regardless of their socioeconomic background or geographical location.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Programs */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Programs</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive initiatives designed to uplift and educate children in underserved communities
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Street Schooling</h3>
              <p className="text-gray-600 text-center">
                Mobile education units bringing quality learning directly to slum communities where children live.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Heart className="w-8 h-8 text-gray-800" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Midday Meals</h3>
              <p className="text-gray-600 text-center">
                Nutritious meals provided to ensure children have the energy and health needed for effective learning.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Life Skills Workshops</h3>
              <p className="text-gray-600 text-center">
                Essential life skills training and career guidance to prepare children for successful futures.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Our Story */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">Our Story</h2>
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-4xl mx-auto">
            <p className="text-lg text-gray-800 mb-6">
              Basti Ki Pathshala Foundation was founded in 2020 by volunteers who believed that every child deserves education, regardless of their circumstances. What started as a simple dream has grown into a movement that's changing lives across urban slums.
            </p>
            <p className="text-lg text-gray-800">
              We started under a tree with just a handful of children, and now we teach 200+ children across 5 locations. Our journey is proof that with dedication and community support, we can create lasting change.
            </p>
          </div>
        </div>

        {/* Our Goals */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">Our Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Free Education</h3>
              <p className="text-gray-600">Provide free education and study materials to underprivileged children</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="bg-yellow-400 w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Heart className="w-6 h-6 text-gray-800" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Health & Nutrition</h3>
              <p className="text-gray-600">Improve hygiene and nutrition standards in slum communities</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Life Skills</h3>
              <p className="text-gray-600">Offer life skills and career guidance for better futures</p>
            </div>
          </div>
        </div>

        {/* Meet the Team */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">Meet the Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Priya Sharma", role: "Founder & Director", image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
              { name: "Rajesh Kumar", role: "Program Manager", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
              { name: "Sneha Patel", role: "Volunteer Coordinator", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
              { name: "Amit Singh", role: "Community Outreach", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" }
            ].map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-semibold text-gray-800 mb-1">{member.name}</h3>
                <p className="text-blue-600 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const VolunteerPage = () => (
    <div className="bg-gray-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Join as a Volunteer</h2>
          <p className="text-xl text-gray-600">
            Your time can change a child's future. Join our mission to bring education to every corner of the community.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                placeholder="Enter your email address"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Why do you want to volunteer? *
              </label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleInputChange}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all resize-none"
                placeholder="Tell us about your motivation and how you'd like to contribute..."
              />
            </div>

            <button
              onClick={handleFormSubmit}
              className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all transform hover:scale-105 shadow-lg"
            >
              Submit Application
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2">What happens next?</h3>
            <p className="text-gray-600">
              After you submit your application, our team will review it and reach out to you within 2-3 business days to discuss volunteer opportunities and next steps.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage />;
      case 'volunteer':
        return <VolunteerPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen font-sans">
      <Navigation />
      {renderPage()}
      <Footer />
    </div>
  );
};

export default App;