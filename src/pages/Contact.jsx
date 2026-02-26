import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import contactHero from '../assets/contact-hero.webp';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ success: null, message: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear status when user starts typing
    if (submitStatus.success !== null) {
      setSubmitStatus({ success: null, message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ success: null, message: '' });

    try {
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

      if (!publicKey || !serviceId || !templateId) {
        setSubmitStatus({ 
          success: false, 
          message: 'Email service is not configured. Please contact the site administrator.' 
        });
        setIsSubmitting(false);
        return;
      }

      // Validate inputs
      if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        setSubmitStatus({ 
          success: false, 
          message: 'Name, email, subject, and message are required' 
        });
        setIsSubmitting(false);
        return;
      }

      // Initialize EmailJS with public key
      emailjs.init(publicKey);

      // Send email using EmailJS
      await emailjs.send(serviceId, templateId, {
        to_email: 'info@masea.com.ng',
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone || 'Not provided',
        subject: formData.subject,
        message: formData.message,
        reply_to: formData.email
      });

      setSubmitStatus({ 
        success: true, 
        message: "Email sent successfully! We'll get back to you soon." 
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus({ 
        success: false, 
        message: error.text || 'Failed to send message. Please try again later.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: '📍', title: 'Address', content: 'Plot 9/10, Road 10 Olaolu Ajayi Close, GRA 3RD Extension, Ado Ekiti, Ekiti State' },
    { icon: '📧', title: 'Email', content: 'info@masea.com.ng' },
    { icon: '📞', title: 'Phone', content: '08034120108' },
    { 
      icon: '🕒', 
      title: 'Business Hours', 
      content: ['Monday - Friday: 8:00 AM - 6:00 PM', 'Saturday: 9:00 AM - 2:00 PM']
    }
  ];

  const formFields = [
    { id: 'name', label: 'Full Name *', type: 'text', required: true },
    { id: 'email', label: 'Email Address *', type: 'email', required: true },
    { id: 'phone', label: 'Phone Number', type: 'tel', required: false },
    { id: 'subject', label: 'Subject *', type: 'text', required: true }
  ];

  return (
    <div className="w-full">
      <motion.section 
        className="text-white py-20 text-center relative overflow-hidden"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          backgroundImage: `url(${contactHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center -250px',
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
            Contact Us
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl opacity-90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 0.4 }}
          >
            Get in touch with our team for professional engineering solutions
          </motion.p>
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <motion.div 
              className="lg:col-span-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.h2 
                className="text-3xl text-gray-800 mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Get In Touch
              </motion.h2>
              <motion.p 
                className="text-gray-600 leading-relaxed mb-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                We're here to help you with all your water, environmental, and electrical engineering 
                needs. Reach out to us through any of the following channels.
              </motion.p>

              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  className="flex gap-6 mb-8"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <motion.div 
                    className="w-12 h-12 flex items-center justify-center bg-blue-50 rounded-full flex-shrink-0 text-2xl"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {info.icon}
                  </motion.div>
                  <div>
                    <h3 className="text-gray-800 text-xl mb-2">{info.title}</h3>
                    {Array.isArray(info.content) ? (
                      info.content.map((line, i) => (
                        <p key={i} className="text-gray-600 my-1">{line}</p>
                      ))
                    ) : (
                      <p className="text-gray-600">{info.content}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div 
              className="lg:col-span-2 bg-white p-10 rounded-lg shadow-md"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.h2 
                className="text-3xl text-gray-800 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Send Us a Message
              </motion.h2>
              
              {submitStatus.success !== null && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mb-6 p-4 rounded-md ${
                    submitStatus.success 
                      ? 'bg-green-50 text-green-800 border border-green-200' 
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}
                >
                  {submitStatus.message}
                </motion.div>
              )}

              <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                {formFields.map((field, index) => (
                  <motion.div
                    key={field.id}
                    className="flex flex-col"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <label htmlFor={field.id} className="text-gray-800 font-semibold mb-2">
                      {field.label}
                    </label>
                    <motion.input
                      type={field.type}
                      id={field.id}
                      name={field.id}
                      value={formData[field.id]}
                      onChange={handleChange}
                      required={field.required}
                      disabled={isSubmitting}
                      className="px-4 py-3.5 border-2 border-gray-200 rounded-md text-base font-sans transition-colors focus:outline-none focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed"
                      whileFocus={{ scale: 1.02, borderColor: '#0066cc' }}
                    />
                  </motion.div>
                ))}

                <motion.div
                  className="flex flex-col"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                >
                  <label htmlFor="message" className="text-gray-800 font-semibold mb-2">
                    Message *
                  </label>
                  <motion.textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="px-4 py-3.5 border-2 border-gray-200 rounded-md text-base font-sans transition-colors focus:outline-none focus:border-primary resize-y min-h-[120px] disabled:opacity-50 disabled:cursor-not-allowed"
                    whileFocus={{ scale: 1.02, borderColor: '#0066cc' }}
                  ></motion.textarea>
                </motion.div>

                <motion.button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="px-10 py-4 bg-primary text-white rounded-md text-lg font-semibold uppercase tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={!isSubmitting ? { scale: 1.05, y: -2, boxShadow: '0 10px 20px rgba(0, 102, 204, 0.3)' } : {}}
                  whileTap={!isSubmitting ? { scale: 0.95 } : {}}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default Contact;
