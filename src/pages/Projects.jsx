import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import projectsHero from '../assets/projects-hero.jpg';
import projectsCta from '../assets/projects-cta.jpg';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Water Treatment Plant Design',
      category: 'Water & Environmental',
      description: 'Comprehensive design and implementation of a modern water treatment facility serving 50,000+ residents.',
      image: '💧'
    },
    {
      id: 2,
      title: 'Industrial Electrical System Upgrade',
      category: 'Electrical',
      description: 'Complete electrical system upgrade for manufacturing facility with improved energy efficiency.',
      image: '⚡'
    },
    {
      id: 3,
      title: 'Environmental Impact Assessment',
      category: 'Water & Environmental',
      description: 'Comprehensive EIA for large-scale infrastructure project ensuring environmental compliance.',
      image: '🌱'
    },
    {
      id: 4,
      title: 'Wastewater Management System',
      category: 'Water & Environmental',
      description: 'Design and installation of advanced wastewater treatment system for industrial complex.',
      image: '🏭'
    },
    {
      id: 5,
      title: 'Commercial Building Electrical Installation',
      category: 'Electrical',
      description: 'Full electrical installation for new commercial building including smart lighting systems.',
      image: '🏢'
    },
    {
      id: 6,
      title: 'Water Quality Monitoring Program',
      category: 'Water & Environmental',
      description: 'Implementation of comprehensive water quality monitoring and testing program.',
      image: '🔬'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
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
          backgroundImage: `url(${projectsHero})`,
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
            Projects Portfolio
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl opacity-90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 0.4 }}
          >
            Showcasing our successful engineering projects and solutions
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
              Our Recent Projects
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              We take pride in delivering high-quality engineering solutions across various sectors. 
              Our portfolio includes successful projects in water management, environmental consultancy, 
              and electrical engineering.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="bg-white rounded-lg overflow-hidden shadow-md"
                variants={itemVariants}
                whileHover={{ 
                  y: -15, 
                  scale: 1.03,
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <motion.div 
                  className="w-full h-48 flex items-center justify-center relative overflow-hidden"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    backgroundImage: `linear-gradient(135deg, #0066cc 0%, #004499 100%)`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <motion.span 
                    className="text-7xl"
                    animate={{ 
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      repeatDelay: 2,
                      delay: index * 0.3
                    }}
                  >
                    {project.image}
                  </motion.span>
                </motion.div>
                <div className="p-8">
                  <motion.span 
                    className="inline-block bg-blue-50 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4"
                    whileHover={{ scale: 1.1 }}
                  >
                    {project.category}
                  </motion.span>
                  <h3 className="text-2xl text-gray-800 mb-4">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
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
          backgroundImage: `url(${projectsCta})`,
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
            Have a Project in Mind?
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 opacity-90"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.9 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Let's discuss how we can help bring your vision to life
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
                Contact Us
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}

export default Projects;
