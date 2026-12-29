import { motion } from 'framer-motion';
import signalBg from '../assets/signal-bg.svg';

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
          backgroundImage: `url("${signalBg}")`,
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
            Software, websites, networks and IT support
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
          <div className="max-w-4xl mx-auto">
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
                "MASEA INTEGRATED SERVICES LIMITED is an IT services company. We help organisations choose, build and look after the technology they rely on every day.",
                "Our work covers two areas: software and web development, and IT support and networking. We are committed to delivering quality services while keeping costs down for our clients, without cutting corners on security or reliability.",
                "We are based in Ado Ekiti, Ekiti State, and serve clients across Nigeria."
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
              { title: 'Innovation', text: 'We leverage cutting-edge technology and innovative solutions to solve practical business problems.' },
              { title: 'Reliability', text: 'We build and maintain systems that people can depend on, and we stay available after the work is done.' },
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
                To provide dependable, cost-effective IT services that solve real problems for our clients 
                and help their organisations work better.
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
                To be a leading IT services company in Africa, recognised for excellence, innovation and 
                integrity.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default About;
