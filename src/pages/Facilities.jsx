import React from 'react';
import { facilitiesData } from '../data/mockData';
import { motion } from 'framer-motion';

const Facilities = () => {
  return (
    <div className="w-full">
      <section className="bg-primary pt-24 pb-16 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">World-Class Facilities</h1>
        <p className="text-lg text-slate-200 max-w-2xl mx-auto px-4">
          We provide a state-of-the-art infrastructure designed to support every aspect of a student's learning journey.
        </p>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilitiesData.map((facility, index) => (
              <motion.div 
                key={facility.id} 
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-100 group relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="h-72 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
                  <img 
                    src={facility.image} 
                    alt={facility.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                <div className="p-8 relative z-20 bg-white">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl shadow-md flex items-center justify-center mb-6 absolute -top-8 right-8 border-4 border-white group-hover:-translate-y-2 transition-transform duration-300">
                    {React.cloneElement(facility.icon, { size: 32 })}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 font-heading mb-4 pr-12">{facility.title}</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Facilities;
