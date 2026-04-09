import { Link } from 'react-router-dom';
import { Compass, Menu, X, User as UserIcon, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2">
              <Compass className="h-8 w-8 text-indigo-600" />
              <span className="text-xl font-bold text-gray-900 tracking-tight">PathFinder</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {!user ? (
                <>
                  <a href="#features" className="text-sm font-medium text-gray-600 hover:text-gray-900">Features</a>
                  <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-gray-900">How it Works</a>
                  <a href="#testimonials" className="text-sm font-medium text-gray-600 hover:text-gray-900">Stories</a>
                  <div className="flex items-center space-x-4">
                    <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900">Log in</Link>
                    <Link 
                      to="/signup" 
                      className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
                    >
                      Get Started
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <Link to="/dashboard" className="text-sm font-medium text-gray-600 hover:text-gray-900">Dashboard</Link>
                  <Link to="/careers" className="text-sm font-medium text-gray-600 hover:text-gray-900">Careers</Link>
                  <div className="flex items-center space-x-4 border-l border-gray-200 pl-6">
                    <Link to="/profile" className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                        <UserIcon className="w-4 h-4" />
                      </div>
                      {user.name}
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="space-y-1 px-2 pb-3 pt-2">
            {!user ? (
              <>
                <a href="#features" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">Features</a>
                <a href="#how-it-works" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">How it Works</a>
                <a href="#testimonials" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">Stories</a>
                <Link to="/login" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">Log in</Link>
                <Link to="/signup" className="block rounded-md bg-indigo-600 px-3 py-2 text-base font-medium text-white hover:bg-indigo-700">Get Started</Link>
              </>
            ) : (
              <>
                <Link to="/dashboard" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">Dashboard</Link>
                <Link to="/careers" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">Careers</Link>
                <Link to="/profile" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">Profile Settings</Link>
                <button onClick={logout} className="w-full text-left block rounded-md px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50">Log out</button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
