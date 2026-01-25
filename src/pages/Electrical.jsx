import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import electricalHero from '../assets/electrical-hero.jpg';
import electricalCta from '../assets/electrical-hero.jpg';

function Electrical() {
  const services = [
    {
      icon: '',
      title: 'Electrical System Design',
      description: 'Professional design of electrical systems for new construction and renovations. We create detailed schematics and specifications that meet all safety codes and regulatory requirements.'
    },
    {
      icon: '',
      title: 'Electrical Installation',
      description: 'Complete electrical installation services including wiring, panel installation, lighting systems, and power distribution. We ensure all installations comply with safety standards.'
    },
    {
      icon: '',
      title: 'Electrical Maintenance & Repair',
      description: 'Preventive maintenance and repair services to keep electrical systems running efficiently and safely. We offer scheduled maintenance programs and emergency repair services.'
    },
    {
      icon: '',
      title: 'Industrial Electrical Systems',
      description: 'Design and installation of complex industrial electrical systems including motor control centers, power distribution, and automation systems.'
    },
    {
      icon: '',
      title: 'Lighting Solutions',
      description: 'Energy-efficient lighting design and installation including LED systems, smart lighting controls, and outdoor lighting solutions.'
    },
    {
      icon: '',
      title: 'Power Backup Systems',
      description: 'Installation and maintenance of backup power systems including generators, UPS systems, and battery backup solutions.'
    },
    {
      icon: '',
      title: 'Electrical Safety Inspections',
      description: 'Comprehensive electrical safety inspections and testing to identify potential hazards and ensure compliance with safety regulations.'
    },
    {
      icon: '',
      title: 'Energy Audits & Efficiency',
      description: 'Energy audits to identify opportunities for reducing energy consumption and costs. We provide recommendations for energy-efficient upgrades.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <div className="w-full">
      <motion.section 
        className="text-white py-20 text-center relative overflow-hidden"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          backgroundImage: `url(${electricalHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-primary/70"></div>
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <motion.h1 
            className="text-4xl md:text-5xl mb-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            Electrical Services
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl opacity-90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 0.4 }}
          >
            Professional electrical system design, installation, and maintenance
          </motion.p>
        </div>
      </motion.section>

      <motion.section 
        className="py-20 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <motion.div 
            className="text-center mb-16 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl text-gray-800 mb-6">
              Our Electrical Services
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              We provide comprehensive electrical engineering services including design, installation, 
              maintenance, and troubleshooting. Our team of certified electricians and engineers 
              ensures safe, efficient, and reliable electrical systems for residential, commercial, 
              and industrial applications.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 p-10 rounded-lg "
                variants={itemVariants}
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <motion.div 
                  className="text-5xl mb-4"
                  animate={{ 
                    rotate: [0, -5, 5, 0],
                    scale: [1, 1.15, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3,
                    delay: index * 0.2
                  }}
                >
                  {service.icon}
                </motion.div>
                <h3 className="text-2xl text-gray-800 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section 
        className="py-20 text-white text-center relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        style={{
          backgroundImage: `url(${electricalCta})`,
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
            Need Electrical Services?
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 opacity-90"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.9 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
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
    </div>
  );
}

export default Electrical;
