import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';

const plans = [
  {
    id: 1,
    name: 'Basic Plan',
    price: '₹999',
    period: '/month',
    features: [
      'Gym Access',
      'Equipment Access',
      'Locker Facility',
      'Free WiFi'
    ],
    popular: false,
  },
  {
    id: 2,
    name: 'Pro Plan',
    price: '₹1999',
    period: '/month',
    features: [
      'Gym Access',
      'Equipment Access',
      'Trainer Support',
      'Diet Consultation',
      'Locker Facility',
      'Free WiFi'
    ],
    popular: true,
  },
  {
    id: 3,
    name: 'Elite Plan',
    price: '₹2999',
    period: '/month',
    features: [
      'Gym Access',
      'Equipment Access',
      'Personal Trainer Support',
      'Advanced Diet Consultation',
      'Premium Features',
      'Massage Therapy',
      'Locker Facility'
    ],
    popular: false,
  }
];

/**
 * Pricing Component
 * 
 * Displays the membership plans available. Highlights the most popular plan 
 * (Pro Plan) using conditional styling and layout scaling to make it stand out.
 * 
 * @returns {JSX.Element} The pricing/membership section.
 */
const Pricing = () => {
  return (
    <section id="membership" className="py-20 bg-gray-50 dark:bg-darker transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-primary font-bold tracking-wider uppercase mb-2">Membership Plans</h2>
            <h3 className="text-4xl font-black text-gray-900 dark:text-white uppercase">Choose Your Plan</h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative bg-white dark:bg-dark rounded-2xl shadow-xl overflow-hidden border ${plan.popular ? 'border-primary shadow-primary/20 scale-105 z-10' : 'border-gray-200 dark:border-gray-800'} transition-transform duration-300`}
            >
              {plan.popular && (
                <div className="absolute top-0 inset-x-0">
                  <div className="bg-primary text-white text-xs font-bold uppercase tracking-widest text-center py-2">
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className={`p-8 ${plan.popular ? 'pt-12' : ''}`}>
                <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{plan.name}</h4>
                <div className="flex items-end mb-6">
                  <span className="text-5xl font-black text-primary">{plan.price}</span>
                  <span className="text-gray-500 dark:text-gray-400 font-medium ml-1 mb-1">{plan.period}</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-600 dark:text-gray-300">
                      <FaCheckCircle className="text-primary mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.popular ? 'bg-primary hover:bg-red-600 text-white shadow-lg shadow-red-500/30' : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white'}`}>
                  Choose Plan
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
