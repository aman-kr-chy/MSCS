import React from 'react';
import { Target, Eye, Heart, BookOpen, Trophy, Users, Quote, Star } from 'lucide-react';

const About = () => {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-primary pt-24 pb-16 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">About Us</h1>
        <p className="text-lg text-slate-200 max-w-2xl mx-auto px-4">
          Learn about our rich history, vision, and the values that drive us to provide excellence in education.
        </p>
      </section>

      {/* Introduction & History */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="School Building" 
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Our History</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading mb-6">A Legacy of Excellence Since 2000</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Mount Summer Convent School was established with a vision to provide holistic education that nurtures the intellectual, emotional, and physical growth of every child. Over the past two decades, we have grown from a small primary school to a premier educational institution.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Our commitment to academic excellence, combined with our emphasis on character building and values, has made us the preferred choice for parents seeking quality education for their children.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="text-2xl font-bold text-primary mb-1">2000</h4>
                  <p className="text-sm text-slate-500">Year Established</p>
                </div>
                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="text-2xl font-bold text-primary mb-1">25+</h4>
                  <p className="text-sm text-slate-500">Awards Won</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                <Eye size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 font-heading mb-4">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed">
                To be a center of excellence in education that empowers students to become lifelong learners, critical thinkers, and responsible global citizens who contribute positively to society.
              </p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-secondary/20 text-secondary-dark rounded-xl flex items-center justify-center mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 font-heading mb-4">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">
                To provide a stimulating learning environment that fosters academic excellence, character development, and personal growth through innovative teaching methodologies and comprehensive programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">What We Stand For</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading mb-16">Our Core Values</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Integrity', icon: <Heart className="text-rose-500" size={32}/>, desc: 'We act with honesty and uphold high ethical standards.' },
              { title: 'Excellence', icon: <Trophy className="text-secondary" size={32}/>, desc: 'We strive for the highest quality in everything we do.' },
              { title: 'Respect', icon: <Users className="text-blue-500" size={32}/>, desc: 'We value diversity and treat everyone with dignity.' },
              { title: 'Learning', icon: <BookOpen className="text-emerald-500" size={32}/>, desc: 'We promote a culture of continuous learning and curiosity.' }
            ].map((value, idx) => (
              <div key={idx} className="p-6">
                <div className="w-20 h-20 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-100">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 font-heading mb-3">{value.title}</h4>
                <p className="text-slate-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading mb-16">What Our Students Say</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Rahul Sharma", grade: "Grade 10", quote: "Mount Summer Convent School has been my second home. The teachers are incredibly supportive and the facilities are top-notch. I've discovered my passion for science here!" },
              { name: "Priya Patel", grade: "Grade 12", quote: "The focus on both academics and extracurricular activities has helped me grow into a confident individual. I am so grateful for the opportunities provided by this amazing school." },
              { name: "Amit Kumar", grade: "Grade 8", quote: "I love the interactive learning approach. Every class is engaging, and the sports facilities are the best! It's truly a great place to learn and have fun." }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative hover:-translate-y-1 hover:shadow-xl transition-all duration-300 text-left">
                <Quote className="absolute top-6 right-6 text-secondary/20" size={48} />
                <div className="flex items-center gap-1 mb-6 text-secondary">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 italic mb-8 leading-relaxed relative z-10">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xl border-2 border-white shadow-sm">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                    <p className="text-xs text-slate-500 font-medium">{testimonial.grade}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Messages */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Our Leadership</h2>
            <h3 className="text-3xl md:text-4xl font-bold font-heading">Messages from the Desk</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Director Message */}
            <div className="flex flex-col gap-6 bg-white/5 p-8 md:p-10 rounded-3xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors duration-300">
              <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                <img 
                  src="./director.png" 
                  alt="Director" 
                  className="w-40 h-40 object-cover rounded-full border-4 border-white/20 shadow-2xl shrink-0 object-top"
                />
                <div className="text-center sm:text-left">
                  <h4 className="text-2xl font-bold font-heading text-secondary mb-1">Honorable Director</h4>
                  <p className="text-slate-300 font-medium mb-4 text-sm">Mount Summer Convent School</p>
                  <p className="text-slate-200 italic leading-relaxed text-sm">
                    "Our ultimate goal is to build a strong foundation of values, ethics, and deep knowledge. We strive continuously to provide a nurturing and holistic environment where every child's unique potential is recognized, encouraged, and developed."
                  </p>
                </div>
              </div>
            </div>

            {/* Principal Message */}
            <div className="flex flex-col gap-6 bg-white/5 p-8 md:p-10 rounded-3xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors duration-300">
              <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                <img 
                  src="./principal.png" 
                  alt="Principal" 
                  className="w-40 h-40 object-cover rounded-full border-4 border-white/20 shadow-2xl shrink-0 object-top"
                />
                <div className="text-center sm:text-left">
                  <h4 className="text-2xl font-bold font-heading text-secondary mb-1">Respected Principal</h4>
                  <p className="text-slate-300 font-medium mb-4 text-sm">Mount Summer Convent School</p>
                  <p className="text-slate-200 italic leading-relaxed text-sm">
                    "Education is about awakening curiosity, fostering creativity, and building character. We are dedicated to ensuring that every single student feels valued, inspired, and empowered to succeed in all walks of life."
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
