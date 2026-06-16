import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaDumbbell, FaTrophy, FaClock } from 'react-icons/fa';

const stats = [
  { id: 1, name: 'Active Members', value: '500+', icon: <FaUsers /> },
  { id: 2, name: 'Expert Trainers', value: '20+', icon: <FaDumbbell /> },
  { id: 3, name: 'Years Experience', value: '10+', icon: <FaTrophy /> },
  { id: 4, name: 'Access', value: '24/7', icon: <FaClock /> },
];

/**
 * About Component
 * 
 * Provides an introduction to the GYMFIT mission. Includes a descriptive
 * image and animated statistics cards (Active Members, Expert Trainers, etc.)
 * to build trust and highlight accomplishments.
 * 
 * @returns {JSX.Element} The about section.
 */
const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-darker transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop" 
                alt="Gym Facility" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 border-4 border-primary/20 rounded-2xl pointer-events-none"></div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-primary font-bold tracking-wider uppercase mb-2">About Us</h2>
            <h3 className="text-4xl font-black mb-6 text-gray-900 dark:text-white uppercase">More Than Just A Gym</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
              At GYMFIT, our mission is to provide an elite fitness experience that inspires and empowers you to reach your full potential. With state-of-the-art equipment, world-class trainers, and a supportive community, we are dedicated to transforming lives through health and wellness.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div key={stat.id} className="bg-white dark:bg-dark p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800 hover:border-primary/50 dark:hover:border-primary/50 transition-colors group">
                  <div className="text-3xl text-primary mb-3 group-hover:scale-110 transition-transform">{stat.icon}</div>
                  <div className="text-2xl font-black text-gray-900 dark:text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">{stat.name}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
