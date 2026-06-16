import React from 'react';
import { motion } from 'framer-motion';

/**
 * Hero Component
 * 
 * The main landing section of the website. Displays a full-screen 
 * background image with a dark overlay, animated entrance text, 
 * and primary calls to action (CTAs).
 * 
 * @returns {JSX.Element} The hero section.
 */
const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Gym Workout" 
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 dark:bg-black/80"></div>
      </div>

      <div className="container mx-auto px-4 z-10 text-center text-white">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-black mb-6 uppercase tracking-tight"
        >
          Transform Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-600">Body</span><br/>
          Transform Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-600">Life</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto"
        >
          Push your limits, achieve your fitness goals, and join a community dedicated to a healthier, stronger you.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#membership" className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-red-600 text-white font-bold rounded-full transition-all transform hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(239,68,68,0.3)]">
            Join Now
          </a>
          <a href="#services" className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-black font-bold rounded-full transition-all">
            View Plans
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
