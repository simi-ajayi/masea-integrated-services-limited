import { motion } from 'framer-motion';
import companyImage from '../assets/logo.png';
import aboutHero from '../assets/logo2.png';

function About() {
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
          backgroundImage: `url(${aboutHero})`,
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
            About MASEA INTEGRATED SERVICES LIMITED
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl opacity-90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 0.4 }}
          >
            Leading the way in water, environmental, and electrical engineering solutions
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.h2 
                className="text-3xl md:text-4xl text-gray-800 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Our Company History
              </motion.h2>
              {[
                "MASEA INTEGRATED SERVICES LIMITED is a leading water and environmental consultancy firm with expertise in electrical engineering services. We are a full-fledged professional engineering company dedicated to providing comprehensive solutions that meet all our clients' engineering service needs.",
                "Our core competency lies in water management, environmental compliance, and electrical system design and installation. We are committed to delivering quality services while minimizing costs for our clients without compromising safety and environmental standards.",
                "Located strategically to serve clients across Nigeria and beyond, MASEA INTEGRATED SERVICES LIMITED combines technical expertise with innovative solutions to address the complex challenges of water resource management, environmental sustainability, and electrical infrastructure."
              ].map((text, i) => (
                <motion.p 
                  key={i}
                  className="text-gray-600 leading-relaxed mb-6 text-lg"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  {text}
                </motion.p>
              ))}
            </motion.div>
            
            <motion.div 
              className="w-full"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.div 
                className="w-full h-96 rounded-lg flex items-center justify-center text-xl overflow-hidden"
                whileHover={{ scale: 1.02, rotate: 1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <img src={companyImage} alt="Company Image" className="w-full h-full object-cover rounded-lg" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section 
        className="py-20 bg-gray-50"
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
            Our Core Values
          </motion.h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { title: 'Excellence', text: 'We strive for excellence in every project, ensuring the highest quality standards in all our services.' },
              { title: 'Innovation', text: 'We leverage cutting-edge technology and innovative solutions to solve complex engineering challenges.' },
              { title: 'Sustainability', text: 'We are committed to environmental sustainability and responsible resource management.' },
              { title: 'Integrity', text: 'We conduct our business with the highest level of integrity and ethical standards.' }
            ].map((value, i) => (
              <motion.div
                key={i}
                className="bg-white p-8 rounded-lg shadow-md text-center"
                variants={itemVariants}
                whileHover={{ 
                  y: -10, 
                  scale: 1.05,
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <motion.h3 
                  className="text-primary text-2xl mb-4"
                  whileHover={{ scale: 1.1 }}
                >
                  {value.title}
                </motion.h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ x: 10 }}
            >
              <motion.h2 
                className="text-primary text-3xl md:text-4xl mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Our Mission
              </motion.h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                To provide innovative, cost-effective, and sustainable water, environmental, and electrical 
                engineering solutions that exceed client expectations while contributing to environmental 
                conservation and community development.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ x: -10 }}
            >
              <motion.h2 
                className="text-primary text-3xl md:text-4xl mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Our Vision
              </motion.h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                To be the leading water and environmental consultancy firm in Africa, recognized for 
                excellence, innovation, and commitment to sustainable development.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default About;
