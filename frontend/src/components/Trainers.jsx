import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaTwitter, FaFacebookF } from 'react-icons/fa';

const trainers = [
  {
    id: 1,
    name: 'Rahul Sharma',
    role: 'Strength Coach',
    image: 'https://images.unsplash.com/photo-1567598508481-65985588e295?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Priya Singh',
    role: 'Yoga Expert',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Aman Verma',
    role: 'Fitness Trainer',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
  }
];

/**
 * Trainers Component
 * 
 * Showcases the expert team at GYMFIT. Renders cards with trainer 
 * images, names, roles, and social media links that appear gracefully 
 * on hover.
 * 
 * @returns {JSX.Element} The trainers section.
 */
const Trainers = () => {
  return (
    <section id="trainers" className="py-20 bg-white dark:bg-dark transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-primary font-bold tracking-wider uppercase mb-2">Expert Team</h2>
            <h3 className="text-4xl font-black text-gray-900 dark:text-white uppercase">Meet Our Trainers</h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative rounded-2xl overflow-hidden shadow-lg"
            >
              <div className="aspect-[3/4] w-full relative">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="absolute bottom-0 inset-x-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="text-2xl font-bold text-white mb-1">{trainer.name}</h4>
                <p className="text-primary font-medium mb-4">{trainer.role}</p>
                
                <div className="flex space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/20 hover:bg-primary flex items-center justify-center text-white backdrop-blur-sm transition-colors">
                    <FaInstagram />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/20 hover:bg-primary flex items-center justify-center text-white backdrop-blur-sm transition-colors">
                    <FaTwitter />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/20 hover:bg-primary flex items-center justify-center text-white backdrop-blur-sm transition-colors">
                    <FaFacebookF />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
