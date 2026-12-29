import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { services } from '../data/services';
import signalBg from '../assets/signal-bg.svg';
import hero3 from '../assets/hero3.jpeg';
import hero5 from '../assets/hero5.png';
// import ctaBg from '../assets/cta-bg.jpg';

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      subtitle: 'WE DESIGN AND BUILD',
      title: 'WEBSITES AND BUSINESS SOFTWARE',
      link: '/services/software-web',
      image: signalBg
    },
    {
      subtitle: 'WE SET UP AND SUPPORT',
      title: 'NETWORKS, CLOUD AND OFFICE IT',
      link: '/services/it-support',
      image: signalBg
    },
    {
      subtitle: 'PROVIDING CLIENTS WITH',
      title: 'COST EFFECTIVE IT SOLUTIONS',
      link: '/about',
      image: hero3
    },
    {
      subtitle: 'WE PROVIDE',
      title: 'TIMELY SERVICE DELIVERY',
      link: '/contact',
      image: hero5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  return (
    <motion.div 
      className="w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Carousel */}
      <section className="relative h-[80vh] overflow-hidden">
        <AnimatePresence mode="wait">
          {slides.map((slide, index) => 
            index === currentSlide && (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  backgroundImage: `url("${slide.image}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
              >
                {/* Overlay for text readability */}
                <div className="absolute inset-0 bg-black/50"></div>
                <motion.div 
                  className="text-center text-white z-10 px-8 relative"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <motion.h2 
                    className="text-2xl md:text-3xl font-normal mb-4 uppercase tracking-wider"
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {slide.subtitle}
                  </motion.h2>
                  <motion.h1 
                    className="text-4xl md:text-5xl font-bold mb-8 leading-tight"
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    {slide.title}
                  </motion.h1>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.9, type: 'spring', stiffness: 200 }}
                  >
                    <Link 
                      to={slide.link} 
                      className="inline-block px-10 py-4 bg-white opacity-70 text-primary rounded-md font-semibold uppercase tracking-wide"
                    >
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="block"
                      >
                        Read more
                      </motion.span>
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>
            )
          )}
        </AnimatePresence>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              className={`h-3 rounded-full border-2 border-white ${
                index === currentSlide 
                  ? 'bg-white w-8' 
                  : 'bg-transparent w-3'
              }`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              animate={{
                width: index === currentSlide ? 32 : 12,
                backgroundColor: index === currentSlide ? 'rgba(255,255,255,1)' : 'transparent'
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <motion.section 
        className="py-20 bg-gray-50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <motion.div 
            className="text-center mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-semibold text-gray-800 mb-8 leading-tight"
              variants={itemVariants}
            >
              Software, websites, networks and IT support for your organisation.
            </motion.h2>
            <motion.div variants={itemVariants}>
              <Link 
                to="/contact" 
                className="inline-block px-10 py-4 bg-white border-2 border-primary text-primary rounded-md font-semibold uppercase tracking-wide"
              >
                <motion.span
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="block"
                >
                  Get Quote
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="max-w-4xl mx-auto">
              <motion.h3 
                className="text-primary text-base uppercase tracking-wide mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Who we are
              </motion.h3>
              <motion.h2 
                className="text-3xl md:text-4xl text-gray-800 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Our Company History
              </motion.h2>
              <motion.p 
                className="text-gray-600 leading-relaxed mb-8 text-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                MASEA INTEGRATED SERVICES LIMITED is an IT services company based in Ado Ekiti. We build 
                websites and business software, and we set up and support the networks, computers and 
                cloud services that organisations depend on. We aim to deliver quality work while keeping 
                costs down, without cutting corners on security or reliability.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <Link 
                  to="/about" 
                  className="inline-block px-8 py-3.5 bg-transparent text-primary border-2 border-primary rounded-md font-semibold"
                >
                  <motion.span
                    // whileHover={{ scale: 1.05, backgroundColor: '#0066cc', color: 'white' }}
                    whileTap={{ scale: 0.95 }}
                    className="block px-8 py-3.5 rounded-md"
                  >
                    Learn More
                  </motion.span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section 
        className="py-20 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <motion.h2 
            className="text-4xl md:text-5xl text-gray-800 text-center mb-12"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Services
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.path}
                className="bg-white p-10 rounded-lg shadow-md text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                }}
              >
                <h3 className="text-2xl text-gray-800 mb-4">
                  {service.name}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.summary}
                </p>
                <Link 
                  to={service.path} 
                  className="text-primary font-semibold no-underline"
                >
                  <motion.span
                    whileHover={{ x: 5 }}
                    className="inline-block"
                  >
                    Learn More →
                  </motion.span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="py-20 text-white text-center relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        style={{
          // backgroundImage: `url(${ctaBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-primary/80"></div>
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <motion.h2 
            className="text-4xl md:text-5xl mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Tell Us What You Need
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 opacity-90"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.9 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Contact us today for a consultation
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
          >
            <Link 
              to="/contact" 
              className="inline-block px-10 py-4 bg-white text-primary rounded-md font-semibold uppercase tracking-wide"
            >
              <motion.span
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="block"
              >
                Get Quote
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  );
}

export default Home;
