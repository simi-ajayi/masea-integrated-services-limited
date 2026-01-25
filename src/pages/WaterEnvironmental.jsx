import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import waterHero from '../assets/hero1.jpg';
import waterCta from '../assets/hero2.jpeg';

function WaterEnvironmental() {
  const services = [
    {
      icon: '',
      title: 'Water Quality Assessment & Testing',
      description: 'Comprehensive water quality analysis and testing services to ensure compliance with national and international standards. We provide detailed reports and recommendations for water treatment and management.'
    },
    {
      icon: '',
      title: 'Water Resource Management',
      description: 'Strategic planning and management of water resources including groundwater assessment, surface water management, and water conservation strategies.'
    },
    {
      icon: '',
      title: 'Environmental Impact Assessment (EIA)',
      description: 'Comprehensive environmental impact assessments for projects to ensure compliance with environmental regulations and sustainable development practices.'
    },
    {
      icon: '',
      title: 'Wastewater Treatment & Management',
      description: 'Design, installation, and maintenance of wastewater treatment systems. We provide solutions for industrial and municipal wastewater management.'
    },
    {
      icon: '',
      title: 'Environmental Compliance & Auditing',
      description: 'Environmental compliance audits and regulatory support to help organizations meet environmental standards and avoid penalties.'
    },
    {
      icon: '',
      title: 'Environmental Monitoring',
      description: 'Continuous monitoring of environmental parameters including air quality, water quality, and soil contamination to ensure ongoing compliance.'
    },
    {
      icon: '',
      title: 'Sustainability Consulting',
      description: 'Development of sustainability strategies and implementation of green practices to reduce environmental impact and improve resource efficiency.'
    },
    {
      icon: '',
      title: 'Environmental Permitting',
      description: 'Assistance with environmental permits and regulatory approvals for projects requiring environmental clearance.'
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
          backgroundImage: `url(${waterHero})`,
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
            Water & Environmental Consultancy
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl opacity-90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 0.4 }}
          >
            Comprehensive solutions for water management and environmental compliance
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
              Our Water & Environmental Services
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              We provide comprehensive water and environmental consultancy services to help organizations 
              manage water resources effectively, ensure environmental compliance, and implement sustainable 
              practices. Our team of experts combines technical knowledge with practical experience to deliver 
              solutions that meet regulatory requirements and environmental standards.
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
                className="bg-gray-50 p-10 rounded-lg  border-primary"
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
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1]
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
          backgroundImage: `url(${waterCta})`,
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
            Need Water or Environmental Consultancy Services?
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

export default WaterEnvironmental;
