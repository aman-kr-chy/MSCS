import React from 'react';
import { BookOpen, Monitor, Users, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { calendarData } from '../data/mockData';

const Academics = () => {
  const classes = [
    { level: 'Pre-Primary', grades: 'Pre-Nursery, Nursery, LKG, UKG', focus: 'Play-way methodology, foundational literacy, and numeracy skills.' },
    { level: 'Primary', grades: 'Class 1 to Class 5', focus: 'Conceptual understanding, language development, and experiential learning.' },
    { level: 'Middle School', grades: 'Class 6 to Class 8', focus: 'Critical thinking, project-based learning, and skill development.' },
    { level: 'Secondary', grades: 'Class 9 to Class 10', focus: 'Board exam preparation, career counseling, and holistic development.' },
    { level: 'Senior Secondary', grades: 'Class 11 to Class 12', focus: 'Specialized streams (Science, Commerce, Humanities) and competitive exam prep.' },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary pt-24 pb-16 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Academics</h1>
        <p className="text-lg text-slate-200 max-w-2xl mx-auto px-4">
          Our comprehensive curriculum is designed to foster intellectual curiosity and academic excellence.
        </p>
      </section>

      {/* Classes Offered */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Academic Structure</h2>
            <h3 className="text-3xl font-bold text-slate-900 font-heading">Classes Offered</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {classes.map((item, index) => (
              <div key={index} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-xl transition-all group">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <BookOpen size={28} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-2 font-heading">{item.level}</h4>
                <p className="text-secondary font-semibold mb-4 text-sm">{item.grades}</p>
                <p className="text-slate-600">{item.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Our Approach</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading mb-6">Innovative Teaching Methodology</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                At Mount Summer, we believe that every child is unique and learns differently. Our teaching methodology blends traditional values with modern pedagogical techniques to create an engaging learning environment.
              </p>
              
              <ul className="space-y-4">
                {[
                  'Student-centric learning approach',
                  'Integration of technology in classrooms',
                  'Experiential and project-based learning',
                  'Continuous and comprehensive evaluation',
                  'Focus on 21st-century skills (4Cs)'
                ].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="text-secondary shrink-0 mt-1" size={20} />
                    <span className="text-slate-700 font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Students learning" className="rounded-2xl shadow-lg w-full h-48 object-cover translate-y-8" />
                <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Smart Class" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calendar Section */}
      <section className="py-20 bg-white relative z-20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl md:text-4xl font-bold text-secondary uppercase tracking-widest font-heading inline-block relative">
              CALENDAR 2026-2027
              <span className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-secondary"></span>
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {/* Academics Box */}
            <motion.div 
              className="bg-white rounded-xl border border-secondary/30 p-6 shadow-lg shadow-secondary/5"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-[#FFF8F0] rounded-lg py-4 mb-6 text-center">
                <h4 className="text-xl font-black text-secondary uppercase tracking-widest font-heading">ACADEMICS</h4>
              </div>
              <div className="space-y-4">
                {calendarData.academics.map((item) => (
                  <div key={item.id} className="bg-slate-50 border border-slate-100 rounded-lg p-4 flex justify-between items-center hover:shadow-md transition-shadow">
                    <span className="font-bold text-slate-800 text-sm md:text-base">{item.event}</span>
                    <span className="bg-secondary text-white text-xs md:text-sm font-bold py-1.5 px-4 rounded-full whitespace-nowrap shadow-sm">
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Holidays & Events Box */}
            <motion.div 
              className="bg-white rounded-xl border border-secondary/30 p-6 shadow-lg shadow-secondary/5"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-[#FFF8F0] rounded-lg py-4 mb-6 text-center">
                <h4 className="text-xl font-black text-secondary uppercase tracking-widest font-heading">HOLIDAYS & EVENTS</h4>
              </div>
              <div className="space-y-4">
                {calendarData.holidays.map((item) => (
                  <div key={item.id} className="bg-slate-50 border border-slate-100 rounded-lg p-4 flex justify-between items-center hover:shadow-md transition-shadow">
                    <span className="font-bold text-slate-800 text-sm md:text-base">{item.event}</span>
                    <span className="bg-secondary text-white text-xs md:text-sm font-bold py-1.5 px-4 rounded-full whitespace-nowrap shadow-sm">
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
