import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const cartCount = getCartCount();

  return (
    <nav className="bg-primary-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
            </svg>
            <span className="text-xl font-bold">ElectroStore</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-primary-200 transition">Home</Link>
            <Link to="/products" className="hover:text-primary-200 transition">Products</Link>
            <Link to="/categories" className="hover:text-primary-200 transition">Categories</Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/cart" className="relative hover:text-primary-200 transition">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <Link to="/orders" className="hover:text-primary-200 transition">Orders</Link>
                <Link to="/profile" className="hover:text-primary-200 transition">Profile</Link>
                {isAdmin() && (
                  <Link to="/admin" className="bg-primary-800 px-3 py-1 rounded hover:bg-primary-900 transition">
                    Admin
                  </Link>
                )}
                <button onClick={handleLogout} className="hover:text-primary-200 transition">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-primary-200 transition">Login</Link>
                <Link to="/signup" className="bg-white text-primary-600 px-4 py-2 rounded hover:bg-primary-50 transition">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              <Link to="/" className="hover:bg-primary-700 px-3 py-2 rounded" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link to="/products" className="hover:bg-primary-700 px-3 py-2 rounded" onClick={() => setIsMenuOpen(false)}>
                Products
              </Link>
              <Link to="/categories" className="hover:bg-primary-700 px-3 py-2 rounded" onClick={() => setIsMenuOpen(false)}>
                Categories
              </Link>
              
              {isAuthenticated ? (
                <>
                  <Link to="/cart" className="hover:bg-primary-700 px-3 py-2 rounded flex items-center justify-between" onClick={() => setIsMenuOpen(false)}>
                    <span>Cart</span>
                    {cartCount > 0 && (
                      <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                  <Link to="/orders" className="hover:bg-primary-700 px-3 py-2 rounded" onClick={() => setIsMenuOpen(false)}>
                    Orders
                  </Link>
                  <Link to="/profile" className="hover:bg-primary-700 px-3 py-2 rounded" onClick={() => setIsMenuOpen(false)}>
                    Profile
                  </Link>
                  {isAdmin() && (
                    <Link to="/admin" className="bg-primary-800 px-3 py-2 rounded" onClick={() => setIsMenuOpen(false)}>
                      Admin Panel
                    </Link>
                  )}
                  <button onClick={handleLogout} className="text-left hover:bg-primary-700 px-3 py-2 rounded">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="hover:bg-primary-700 px-3 py-2 rounded" onClick={() => setIsMenuOpen(false)}>
                    Login
                  </Link>
                  <Link to="/signup" className="bg-white text-primary-600 px-3 py-2 rounded text-center" onClick={() => setIsMenuOpen(false)}>
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
