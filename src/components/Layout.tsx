import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Home, FileText, BarChart3, LogOut, User, UserCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
 
interface LayoutProps {
  children: React.ReactNode;
}
 
export function Layout({ children }: LayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
 
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };
 
  const isActive = (path: string) => location.pathname === path;

  // Debug log to check user role
 
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 ">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl shadow-lg">
                <Home className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Rent My Place
              </span>
            </Link>
 
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className={`text-sm font-medium transition-all duration-200 px-3 py-2 rounded-lg ${
                  isActive('/') 
                    ? 'text-blue-600 bg-blue-50' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                Home
              </Link>
              
              {/* Show Apply only for users with 'user' role */}
              {user && user.role === 'user' && (
                <>
                  <Link
                    to="/apply"
                    className={`text-sm font-medium transition-all duration-200 px-3 py-2 rounded-lg ${
                      isActive('/apply') 
                        ? 'text-blue-600 bg-blue-50' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    Apply
                  </Link>
                  <Link
                    to="/my-applications"
                    className={`text-sm font-medium transition-all duration-200 px-3 py-2 rounded-lg ${
                      isActive('/my-applications') 
                        ? 'text-blue-600 bg-blue-50' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    My Applications
                  </Link>
                  <Link
                    to="/portal"
                    className={`text-sm font-medium transition-all duration-200 px-3 py-2 rounded-lg ${
                      isActive('/portal') 
                        ? 'text-blue-600 bg-blue-50' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    User Portal
                  </Link>
                </>
              )}
              
              {/* Show Dashboard only for users with 'owner' role */}
              {user && user.role === 'owner' && (
                <Link
                  to="/dashboard"
                  className={`text-sm font-medium transition-all duration-200 px-3 py-2 rounded-lg ${
                    isActive('/dashboard') 
                      ? 'text-blue-600 bg-blue-50' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Dashboard
                </Link>
              )}
            </nav>
 
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="hidden sm:flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-2 rounded-full">
                      <User className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">{user.email}</span>
                      <span className="block text-xs bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-medium">
                      {user.role === 'owner' ? 'Owner' : 'Tenant'}
                    </span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLogout}
                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-red-600 rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </motion.button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                    to="/signin"
                      className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors px-4 py-2 rounded-lg hover:bg-gray-50"
                  >
                    Sign In
                  </Link>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                    to="/signup"
                      className="inline-flex items-center px-6 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    Sign Up
                  </Link>
                  </motion.div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
 
      {/* Mobile Navigation */}
      {user && (
        <div className="md:hidden bg-white/80 backdrop-blur-md border-b border-white/20">
          <div className="flex justify-around py-3 px-4">
            <Link
              to="/"
              className={`flex flex-col items-center space-y-1 px-3 py-2 text-xs font-medium rounded-xl transition-all duration-200 ${
                isActive('/') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Home className="h-5 w-5" />
              <span>Home</span>
            </Link>
            
            {/* Mobile Apply - only for users */}
            {user.role === 'user' && (
              <>
                <Link
                  to="/apply"
                  className={`flex flex-col items-center space-y-1 px-3 py-2 text-xs font-medium rounded-xl transition-all duration-200 ${
                    isActive('/apply') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <FileText className="h-5 w-5" />
                  <span>Apply</span>
                </Link>
                <Link
                  to="/my-applications"
                  className={`flex flex-col items-center space-y-1 px-3 py-2 text-xs font-medium rounded-xl transition-all duration-200 ${
                    isActive('/my-applications') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Clock className="h-5 w-5" />
                  <span>Applications</span>
                </Link>
                <Link
                  to="/portal"
                  className={`flex flex-col items-center space-y-1 px-3 py-2 text-xs font-medium rounded-xl transition-all duration-200 ${
                    isActive('/portal') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <UserCircle className="h-5 w-5" />
                  <span>Portal</span>
                </Link>
              </>
            )}
            
            {/* Mobile Dashboard - only for owners */}
            {user.role === 'owner' && (
              <Link
                to="/dashboard"
                className={`flex flex-col items-center space-y-1 px-3 py-2 text-xs font-medium rounded-xl transition-all duration-200 ${
                  isActive('/dashboard') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <BarChart3 className="h-5 w-5" />
                <span>Dashboard</span>
              </Link>
            )}
          </div>
        </div>
      )}
 
      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="flex-1"
      >
        {children}
      </motion.main>
    </div>
  );
}