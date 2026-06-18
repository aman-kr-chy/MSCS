import React from 'react';
import { facultyData } from '../data/mockData';
import { motion } from 'framer-motion';

const Faculty = () => {
  return (
    <div className="w-full">
      <section className="bg-primary pt-24 pb-16 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Our Faculty</h1>
        <p className="text-lg text-slate-200 max-w-2xl mx-auto px-4">
          Meet our team of experienced, dedicated, and passionate educators who inspire students every day.
        </p>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facultyData.map((faculty, index) => (
              <motion.div 
                key={faculty.id} 
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="aspect-[4/5] overflow-hidden relative bg-slate-100">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
                  <img 
                    src={faculty.image} 
                    alt={faculty.name} 
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center relative z-20 bg-white">
                  <h3 className="text-xl font-bold text-slate-900 font-heading mb-1">{faculty.name}</h3>
                  <p className="text-secondary font-bold text-sm mb-3 uppercase tracking-wide">{faculty.role}</p>
                  <div className="w-12 h-1 bg-slate-100 mx-auto mb-3"></div>
                  <p className="text-slate-500 text-sm">{faculty.qualification}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faculty;
