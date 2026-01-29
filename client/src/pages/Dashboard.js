import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBook, FiSearch, FiUsers, FiMessageSquare, FiArrowRight } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const quickActions = [
    {
      title: 'Browse Classes',
      description: 'View and join classes',
      icon: <FiBook size={32} />,
      path: '/classes',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Search Students',
      description: 'Find study partners',
      icon: <FiSearch size={32} />,
      path: '/search',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'My Connections',
      description: 'View your study buddies',
      icon: <FiUsers size={32} />,
      path: '/connections',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      title: 'Chat',
      description: 'Message your connections',
      icon: <FiMessageSquare size={32} />,
      path: '/chat',
      gradient: 'from-green-500 to-emerald-500'
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 mb-8 relative overflow-hidden"
        >
          {/* Background gradient orb */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              >
                <HiSparkles className="text-4xl text-yellow-400" />
              </motion.div>
              <h1 className="text-4xl font-bold text-white font-poppins">
                Welcome back, <span className="gradient-text">{user?.name}</span>!
              </h1>
            </div>

            <div className="space-y-2 text-gray-300">
              <p className="text-lg">{user?.email}</p>
              {user?.major && (
                <p className="text-lg">
                  <span className="text-purple-400 font-semibold">{user.major}</span>
                  {user?.year && <span> • {user.year}</span>}
                </p>
              )}
              {user?.bio && (
                <p className="mt-4 text-gray-400 max-w-2xl">{user.bio}</p>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <p className="text-gray-400 text-sm">Classes</p>
                <p className="text-3xl font-bold text-white">{user?.classes?.length || 0}</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <p className="text-gray-400 text-sm">Connections</p>
                <p className="text-3xl font-bold text-white">
                  {user?.connections?.filter(c => c.status === 'accepted').length || 0}
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <p className="text-gray-400 text-sm">Status</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                  <p className="text-white font-semibold">Active</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6 font-poppins">Quick Actions</h2>
          
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            {quickActions.map((action, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(action.path)}
                className="glass rounded-2xl p-6 cursor-pointer group relative overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${action.gradient} mb-4 text-white shadow-lg`}>
                    {action.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2 font-poppins">
                    {action.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mb-4">
                    {action.description}
                  </p>
                  
                  <div className="flex items-center text-purple-400 font-semibold group-hover:translate-x-2 transition-transform">
                    <span className="text-sm">Get Started</span>
                    <FiArrowRight className="ml-2" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Classes Section */}
        {user?.classes && user.classes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass rounded-2xl p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white font-poppins">Your Classes</h2>
                <p className="text-gray-400 mt-1">
                  You're enrolled in {user.classes.length} {user.classes.length === 1 ? 'class' : 'classes'}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/classes')}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-glow-purple transition-all flex items-center gap-2"
              >
                <span>View All</span>
                <FiArrowRight />
              </motion.button>
            </div>
            
            <div className="h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full" />
          </motion.div>
        )}

        {/* Empty state for no classes */}
        {(!user?.classes || user.classes.length === 0) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass rounded-2xl p-12 text-center"
          >
            <FiBook className="text-6xl text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No Classes Yet</h3>
            <p className="text-gray-400 mb-6">Start by adding classes to find study partners</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/classes')}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-xl font-semibold inline-flex items-center gap-2"
            >
              <FiBook />
              <span>Browse Classes</span>
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
