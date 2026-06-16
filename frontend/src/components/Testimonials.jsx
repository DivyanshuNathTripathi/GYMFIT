import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    review: 'Joining GYMFIT was the best decision I made for my health. The trainers are incredibly supportive and the facilities are top-notch. I lost 15kg in 6 months!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Michael Chen',
    review: 'The equipment here is state-of-the-art and the environment is highly motivating. Whether you are a beginner or a pro, this is the place to be.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Emma Williams',
    review: 'I love the group fitness classes! The instructors have so much energy. It makes working out feel less like a chore and more like a fun community event.',
    rating: 4,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop',
  }
];

/**
 * Testimonials Component
 * 
 * Displays feedback from current gym members. Renders a grid of review 
 * cards containing member quotes, star ratings, and profile images.
 * 
 * @returns {JSX.Element} The testimonials section.
 */
const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-gray-50 dark:bg-darker transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-primary font-bold tracking-wider uppercase mb-2">Success Stories</h2>
            <h3 className="text-4xl font-black text-gray-900 dark:text-white uppercase">What Our Members Say</h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white dark:bg-dark p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'} />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6 italic">"{testimonial.review}"</p>
              
              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h5 className="font-bold text-gray-900 dark:text-white">{testimonial.name}</h5>
                  <span className="text-sm text-gray-500 dark:text-gray-500">Member</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
