import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function Footer() {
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
    hidden: { opacity: 0, y: 20 },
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
    <motion.footer 
      className="bg-gray-900 text-white py-12 mt-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="mb-4 text-primary text-xl font-semibold">Quick Links</h3>
          <ul className="list-none p-0 m-0">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About us' },
              { to: '/projects', label: 'Projects Portfolio' },
              { to: '/contact', label: 'Contact' }
            ].map((link, i) => (
              <motion.li 
                key={link.to}
                className="mb-2"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link 
                  to={link.to} 
                  className="text-gray-300 no-underline hover:text-primary transition-colors"
                >
                  <motion.span
                    whileHover={{ x: 5 }}
                    className="inline-block"
                  >
                    {link.label}
                  </motion.span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="mb-4 text-primary text-xl font-semibold">Services</h3>
          <ul className="list-none p-0 m-0">
            {[
              { to: '/services/water-environmental', label: 'Water & Environmental Consultancy' },
              { to: '/services/electrical', label: 'Electrical Services' }
            ].map((link, i) => (
              <motion.li 
                key={link.to}
                className="mb-2"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link 
                  to={link.to} 
                  className="text-gray-300 no-underline hover:text-primary transition-colors"
                >
                  <motion.span
                    whileHover={{ x: 5 }}
                    className="inline-block"
                  >
                    {link.label}
                  </motion.span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="mb-4 text-primary text-xl font-semibold">Contact Info</h3>
          {[
            { label: 'Email:', value: 'info@masea.com.ng' },
            { label: 'Phone:', value: '08034120108' },
            { label: 'Address:', value: 'Plot 9/10, Road 10 Olaolu Ajayi Close, GRA 3RD Extension, Ado Ekiti, Ekiti State' }
          ].map((info, i) => (
            <motion.p 
              key={i}
              className="my-2 text-gray-300 leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <strong>{info.label}</strong> {info.value}
            </motion.p>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="mb-4 text-primary text-xl font-semibold">Follow Us</h3>
          <div className="flex gap-4 flex-wrap">
            {['Facebook', 'Twitter', 'LinkedIn', 'Instagram'].map((social, i) => (
              <motion.a
                key={social}
                href="#"
                aria-label={social}
                className="px-4 py-2 bg-gray-800 rounded-md text-gray-300 no-underline hover:bg-primary transition-colors"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                {social}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="max-w-7xl mx-auto mt-8 pt-6 px-8 border-t border-gray-800 text-center text-gray-500"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      >
        <p>&copy; {new Date().getFullYear()} MASEA INTEGRATED SERVICES LIMITED. All rights reserved.</p>
      </motion.div>
    </motion.footer>
  );
}

export default Footer;
