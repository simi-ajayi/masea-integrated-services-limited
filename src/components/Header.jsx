import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo2.png';
import { ChevronDown } from 'lucide-react';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  const menuVariants = {
    closed: {
      x: '100%',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    },
    open: {
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    }
  };

  const overlayVariants = {
    closed: { opacity: 0, pointerEvents: 'none' },
    open: { opacity: 1, pointerEvents: 'auto' }
  };

  const menuItemVariants = {
    closed: { opacity: 0, x: 20 },
    open: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        type: 'spring',
        stiffness: 300
      }
    })
  };

  return (
    <motion.header 
      className="bg-white shadow-md py-4 sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/" className="text-primary w-40 h-28 flex items-center justify-center absolute top-0 md:left-auto left-0 text-2xl font-bold no-underline">
          
            <img src={logo} alt="Waterpoints" className="" />
              <div className=' text-sm absolute bottom-7'>WaterPoints</div>
          </Link>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
                  
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to="/" 
              className={`text-gray-800 font-medium no-underline hover:text-primary transition-colors ${
                location.pathname === '/' ? 'text-primary' : ''
              }`}
            >
             Home
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to="/about" 
              className={`text-gray-800 font-medium no-underline hover:text-primary transition-colors ${
                location.pathname === '/about' ? 'text-primary' : ''
              }`}
            >
              About us
            </Link>
          </motion.div>
          
          <div 
            className="relative cursor-pointer"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <motion.span 
              className="text-gray-800 font-medium hover:text-primary flex items-center gap-0.5 transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              Services
              <ChevronDown className="w-4 h-4" /> 
            </motion.span>
            <AnimatePresence>
              {isServicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 bg-white shadow-lg rounded-md py-2 min-w-[250px] mt-2"
                >
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Link 
                      to="/services/water-environmental" 
                      className="block px-6 py-3 text-gray-800 no-underline hover:bg-blue-50 hover:text-primary transition-colors"
                    >
                      Water & Environmental Consultancy
                    </Link>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    <Link 
                      to="/services/electrical" 
                      className="block px-6 py-3 text-gray-800 no-underline hover:bg-blue-50 hover:text-primary transition-colors"
                    >
                      Electrical Services
                    </Link>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
  
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to="/contact" 
              className={`text-gray-800 font-medium no-underline hover:text-primary transition-colors ${
                location.pathname === '/contact' ? 'text-primary' : ''
              }`}
            >
              Contact
            </Link>
          </motion.div>
        </nav>

        {/* Mobile Menu Button */}
        <motion.button 
          className="md:hidden flex flex-col bg-transparent border-none cursor-pointer p-2 gap-1 z-50 relative"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          whileTap={{ scale: 0.9 }}
        >
          <motion.span 
            className="w-6 h-0.5 bg-gray-800"
            animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span 
            className="w-6 h-0.5 bg-gray-800"
            animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span 
            className="w-6 h-0.5 bg-gray-800"
            animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>

        {/* Mobile Sidebar - Slides from right, half screen */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                variants={overlayVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="fixed inset-0 bg-black/50 z-40 md:hidden"
                onClick={() => setIsMenuOpen(false)}
              />
              <motion.nav
                variants={menuVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="fixed top-0 right-0 w-1/2 h-full bg-white shadow-2xl z-50 md:hidden flex flex-col py-20 px-8"
              >
                {[
                  // { to: '/projects', label: 'Projects Portfolio' },
                  { to: '/', label: 'Home' },
                  { to: '/about', label: 'About us' },
                  { to: '/services/water-environmental', label: 'Water & Environmental' },
                  { to: '/services/electrical', label: 'Electrical Services' },
                  { to: '/contact', label: 'Contact' }
                ].map((item, i) => (
                  <motion.div
                    key={item.to}
                    custom={i}
                    variants={menuItemVariants}
                    initial="closed"
                    animate="open"
                  >
                    <Link
                      to={item.to}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block py-4 text-gray-800 font-medium no-underline hover:text-primary transition-colors text-lg ${
                        location.pathname === item.to ? 'text-primary' : ''
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

export default Header;
