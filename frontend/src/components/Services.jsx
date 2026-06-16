import React from 'react';
import { motion } from 'framer-motion';
import { FaHeartbeat, FaDumbbell, FaRunning, FaAppleAlt, FaUsers, FaBicycle } from 'react-icons/fa';

const servicesList = [
  { id: 1, title: 'Personal Training', icon: <FaDumbbell />, desc: 'One-on-one personalized coaching tailored to your specific goals.' },
  { id: 2, title: 'Strength Training', icon: <FaHeartbeat />, desc: 'Build muscle and power with our extensive free weights and machines.' },
  { id: 3, title: 'Cardio Programs', icon: <FaRunning />, desc: 'Boost endurance with treadmills, ellipticals, and tailored cardio plans.' },
  { id: 4, title: 'Weight Loss', icon: <FaBicycle />, desc: 'Effective fat-burning routines designed by our certified experts.' },
  { id: 5, title: 'Nutrition Guidance', icon: <FaAppleAlt />, desc: 'Custom meal plans and dietary advice to fuel your workouts.' },
  { id: 6, title: 'Group Classes', icon: <FaUsers />, desc: 'High-energy classes like HIIT, Zumba, and Yoga to keep you motivated.' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

/**
 * Services Component
 * 
 * Renders a grid of service cards (e.g., Personal Training, Group Classes) 
 * offered by the gym. Utilizes Framer Motion for staggered entrance animations 
 * on scroll.
 * 
 * @returns {JSX.Element} The services section.
 */
const Services = () => {
  return (
    <section id="services" className="py-20 bg-white dark:bg-dark transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-primary font-bold tracking-wider uppercase mb-2">Our Services</h2>
            <h3 className="text-4xl font-black text-gray-900 dark:text-white uppercase">What We Offer</h3>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {servicesList.map((service) => (
            <motion.div 
              key={service.id} 
              variants={itemVariants}
              className="bg-gray-50 dark:bg-darker p-8 rounded-2xl border border-gray-100 dark:border-gray-800 hover:shadow-xl hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h4>
              <p className="text-gray-600 dark:text-gray-400">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
