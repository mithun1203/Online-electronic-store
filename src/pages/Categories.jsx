import React from 'react';
import { useNavigate } from 'react-router-dom';

const Categories = () => {
  const navigate = useNavigate();

  const categories = [
    {
      name: 'Smartphones',
      icon: '📱',
      description: 'Latest smartphones and accessories',
      color: 'from-blue-400 to-blue-600',
    },
    {
      name: 'Laptops',
      icon: '💻',
      description: 'High-performance laptops and notebooks',
      color: 'from-purple-400 to-purple-600',
    },
    {
      name: 'Televisions',
      icon: '📺',
      description: 'Smart TVs and home entertainment',
      color: 'from-green-400 to-green-600',
    },
    {
      name: 'Audio',
      icon: '🎧',
      description: 'Premium audio devices',
      color: 'from-red-400 to-red-600',
    },
    {
      name: 'Cameras',
      icon: '📷',
      description: 'Professional and consumer cameras',
      color: 'from-yellow-400 to-yellow-600',
    },
    {
      name: 'Gaming',
      icon: '🎮',
      description: 'Gaming consoles and accessories',
      color: 'from-pink-400 to-pink-600',
    },
    {
      name: 'Tablets',
      icon: '📱',
      description: 'iPads and Android tablets',
      color: 'from-indigo-400 to-indigo-600',
    },
    {
      name: 'Wearables',
      icon: '⌚',
      description: 'Smart watches and fitness bands',
      color: 'from-teal-400 to-teal-600',
    },
  ];

  const handleCategoryClick = (categoryName) => {
    navigate(`/products?category=${categoryName}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Shop by Category</h1>
          <p className="text-lg text-gray-600">
            Browse our wide range of electronic products
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category.name}
              onClick={() => handleCategoryClick(category.name)}
              className="cursor-pointer group"
            >
              <div className={`bg-gradient-to-br ${category.color} rounded-lg p-8 text-white shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-300`}>
                <div className="text-6xl mb-4 text-center">{category.icon}</div>
                <h3 className="text-2xl font-bold text-center mb-2">
                  {category.name}
                </h3>
                <p className="text-center text-white text-opacity-90">
                  {category.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Section */}
        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Why Choose ElectroStore?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Verified Products</h3>
              <p className="text-gray-600">100% authentic products from authorized sellers</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Best Prices</h3>
              <p className="text-gray-600">Competitive pricing on all categories</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Quick shipping across India</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
