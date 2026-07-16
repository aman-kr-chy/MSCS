import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ChevronRight, Star, X, CheckCircle, ShieldCheck, Monitor, Globe } from 'lucide-react';
import { motion, AnimatePresence, useInView, useMotionValue, useTransform, useScroll } from 'framer-motion';
import { statsData, highlightsData, newsData, toppersData } from '../data/mockData';
import Tilt from 'react-parallax-tilt';
import { useRef, useEffect } from 'react';

function Counter({ end, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let startTimestamp = null;
      const duration = 2500;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function SpotlightCard({ item }) {
  const divRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current || isFocused) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => { setIsFocused(true); setOpacity(1); };
  const handleBlur = () => { setIsFocused(false); setOpacity(0); };
  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <Tilt
      tiltMaxAngleX={10}
      tiltMaxAngleY={10}
      scale={1.02}
      transitionSpeed={2500}
      className="relative overflow-hidden rounded-2xl p-8 group h-full glass-premium hover:border-primary/40 transition-all duration-300 hover:-translate-y-2"
    >
      <div 
        ref={divRef}
        onMouseMove={handleMouseMove}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(30, 58, 138, 0.08), transparent 40%)`,
          opacity
        }}
      />
      <div className="relative z-10 pointer-events-none">
        <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
          {item.icon}
        </div>
        <h4 className="text-xl font-bold text-slate-900 mb-3 font-heading">{item.title}</h4>
        <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
      </div>
    </Tilt>
  );
}

function MagneticWrapper({ children, className }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const Home = () => {
  const [selectedNews, setSelectedNews] = useState(null);
  const [showAllNews, setShowAllNews] = useState(false);

  // Mouse Parallax for Hero
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX / innerWidth) * 2 - 1);
    mouseY.set((clientY / innerHeight) * 2 - 1);
  };

  const floatX = useTransform(mouseX, [-1, 1], [-20, 20]);
  const floatY = useTransform(mouseY, [-1, 1], [-20, 20]);
  const floatXReverse = useTransform(mouseX, [-1, 1], [20, -20]);
  const floatYReverse = useTransform(mouseY, [-1, 1], [20, -20]);

  // Scroll Parallax for sections
  const { scrollYProgress } = useScroll();
  const yParallaxFast = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const yParallaxSlow = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };
  
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }
    }
  };

  const textRevealContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.2 }
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section 
        className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-slate-900 pt-20"
        onMouseMove={handleMouseMove}
      >
        {/* Dynamic Mesh Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-primary/40 rounded-full blur-[120px]"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.5, 1],
              rotate: [0, -90, 0],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-secondary/30 rounded-full blur-[100px]"
          />
        </div>

        <div className="container mx-auto px-4 z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
            
            {/* Text Content */}
            <motion.div 
              className="lg:w-1/2 text-center lg:text-left text-white relative z-10"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.span variants={fadeInUp} className="inline-block py-1.5 px-4 rounded-full bg-[#F97316]/10 text-[#FB923C] font-bold text-sm mb-6 border border-[#F97316]/20 backdrop-blur-md shadow-soft">
                Admissions Open for 2026–27 | CBSE Curriculum
              </motion.span>
              <motion.h1 
                variants={fadeInUp} 
                className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 leading-tight text-white"
              >
                Building Bright Futures Through Excellence in Education
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
                Experience a smart learning environment that empowers students with knowledge, character, and skills for a bright future.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-wrap justify-center lg:justify-start gap-4">
                <MagneticWrapper>
                  <Link to="/admissions" className="bg-[#F97316] text-white font-bold py-4 px-8 rounded-full hover:bg-[#EA580C] transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(249,115,22,0.4)] flex items-center gap-2 group">
                    Enroll Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </MagneticWrapper>
                <MagneticWrapper>
                  <Link to="/contact" className="bg-white/10 border-2 border-white/30 text-white font-bold py-3.5 px-8 rounded-full hover:bg-white/20 backdrop-blur-md transition-all shadow-lg flex items-center justify-center">
                    Book Campus Visit
                  </Link>
                </MagneticWrapper>
              </motion.div>
              
              {/* Trust Badges */}
              <motion.div variants={fadeInUp} className="mt-12 flex flex-wrap justify-center lg:justify-start gap-5 text-sm font-medium text-slate-300">
                <div className="flex items-center gap-2"><CheckCircle size={18} className="text-secondary-light"/> Experienced Faculty</div>
                <div className="flex items-center gap-2"><ShieldCheck size={18} className="text-secondary-light"/> Safe Campus</div>
                <div className="flex items-center gap-2"><Monitor size={18} className="text-secondary-light"/> Smart Classrooms</div>
                <div className="flex items-center gap-2"><Globe size={18} className="text-secondary-light"/> Digital Learning</div>
              </motion.div>
            </motion.div>

            {/* Animated Image */}
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            >
              <div className="relative w-full max-w-lg mx-auto">
                {/* Background glow */}
                <div className="absolute inset-0 bg-secondary/30 rounded-full blur-[100px]"></div>
                
                {/* Floating Image 1 - Main Students Studying */}
                <motion.div 
                  animate={{ y: [-15, 15, -15] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-20 rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
                >
                  <img 
                    src="./hero-students.jpg" 
                    alt="Mount Summer Convent School Students" 
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="flex -space-x-2">
                        {[1,2,3].map(i => (
                          <div key={i} className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white flex items-center justify-center overflow-hidden">
                            <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" />
                          </div>
                        ))}
                      </div>
                      <span className="text-xs font-bold bg-secondary text-primary px-2 py-1 rounded-full">+1.5k Enrolled</span>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Element 2 - Book icon */}
                <motion.div 
                  style={{ x: floatX, y: floatYReverse }}
                  animate={{ rotate: [0, 5, 0] }}
                  whileHover={{ scale: 1.1, zIndex: 40 }}
                  whileTap={{ scale: 0.95 }}
                  drag
                  dragConstraints={{ top: -30, left: -30, right: 30, bottom: 30 }}
                  transition={{ rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" }, scale: { duration: 0.2 } }}
                  className="absolute -top-10 -right-4 md:-right-10 z-30 bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/20 cursor-grab active:cursor-grabbing"
                >
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                  </div>
                  <p className="font-bold text-slate-800 text-sm">Interactive</p>
                  <p className="text-xs text-slate-500">Learning</p>
                </motion.div>

                {/* Floating Element 3 - Achievement */}
                <motion.div 
                  style={{ x: floatXReverse, y: floatY }}
                  animate={{ rotate: [0, -5, 0] }}
                  whileHover={{ scale: 1.1, zIndex: 40 }}
                  whileTap={{ scale: 0.95 }}
                  drag
                  dragConstraints={{ top: -30, left: -30, right: 30, bottom: 30 }}
                  transition={{ rotate: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }, scale: { duration: 0.2 } }}
                  className="absolute -bottom-10 -left-4 md:-left-10 z-30 bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/20 flex items-center gap-4 cursor-grab active:cursor-grabbing"
                >
                  <div className="w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-lg">100%</p>
                    <p className="text-xs text-slate-500 font-medium">Success Rate</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white relative z-20 -mt-10 mx-4 md:mx-12 rounded-2xl shadow-xl">
        <div className="container mx-auto px-4">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            {statsData.map((stat, index) => (
              <motion.div 
                key={stat.id} 
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-16 h-16 mx-auto bg-primary/5 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-4">
                  {stat.icon}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2 font-heading">
                  <Counter end={stat.number} suffix={stat.suffix} />
                </h3>
                <p className="text-slate-500 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Leadership Messages Section */}
      <section className="py-20 bg-slate-50 border-b border-slate-100 overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Our Leadership</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading">Messages from the Desk</h3>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Director Message */}
            <motion.div 
              className="flex flex-col gap-6 bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform duration-300"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                <img 
                  src="./director.png" 
                  alt="Director" 
                  className="w-40 h-40 object-cover rounded-full border-4 border-primary/10 shadow-xl shrink-0 object-top"
                />
                <div className="text-center sm:text-left">
                  <h4 className="text-2xl font-bold font-heading text-primary mb-1">Honorable Director</h4>
                  <p className="text-slate-500 font-medium mb-4 text-sm">Mount Summer Convent School</p>
                  <p className="text-slate-600 italic leading-relaxed text-sm relative">
                    <span className="text-4xl text-secondary opacity-50 absolute -top-4 -left-2">"</span>
                    Our ultimate goal is to build a strong foundation of values, ethics, and deep knowledge. We strive continuously to provide a nurturing and holistic environment where every child's unique potential is recognized, encouraged, and developed.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Principal Message */}
            <motion.div 
              className="flex flex-col gap-6 bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform duration-300"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                <img 
                  src="./principal.png" 
                  alt="Principal" 
                  className="w-40 h-40 object-cover rounded-full border-4 border-primary/10 shadow-xl shrink-0 object-top"
                />
                <div className="text-center sm:text-left">
                  <h4 className="text-2xl font-bold font-heading text-primary mb-1">Vice Principal</h4>
                  <p className="text-slate-500 font-medium mb-4 text-sm">Mount Summer Convent School</p>
                  <p className="text-slate-600 italic leading-relaxed text-sm relative">
                    <span className="text-4xl text-secondary opacity-50 absolute -top-4 -left-2">"</span>
                    Education is about awakening curiosity, fostering creativity, and building character. We are dedicated to ensuring that every single student feels valued, inspired, and empowered to succeed in all walks of life.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading mb-4">The Mount Summer Advantage</h3>
            <p className="text-slate-600">We provide a holistic learning environment that nurtures intellectual, physical, and emotional growth.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlightsData.map((item, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="h-full"
              >
                <SpotlightCard item={item} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Toppers Section */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Our Pride</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading mb-4">Meet Our Toppers</h3>
            <p className="text-slate-600">Celebrating excellence, hard work, and the incredible achievements of our brightest stars.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1400px] mx-auto">
            {toppersData.map((topper, index) => (
              <motion.div 
                key={topper.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Tilt
                  tiltMaxAngleX={8}
                  tiltMaxAngleY={8}
                  scale={1.03}
                  transitionSpeed={2500}
                  className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 relative group h-[450px] cursor-pointer hover:shadow-2xl transition-all duration-300"
                >
                  {/* Full Image */}
                  <img 
                    src={topper.image} 
                    alt={topper.name} 
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Marks Badge (Always Visible & Animated) */}
                  <motion.div 
                    className="absolute top-4 right-4 z-30 bg-secondary text-white px-4 py-1.5 rounded-full shadow-lg font-bold text-sm border-2 border-white/20 flex items-center gap-2"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 20, -20, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Star size={16} fill="currentColor" />
                    </motion.div>
                    Marks: {topper.score}
                  </motion.div>

                  {/* Always visible base gradient (for name before hover) */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 pointer-events-none"></div>
                  
                  {/* Name always shown at bottom */}
                  <div className="absolute bottom-6 left-6 right-6 z-30 text-left pointer-events-none">
                    <h4 className="text-2xl font-bold font-heading text-white mb-1 drop-shadow-md">{topper.name}</h4>
                    <p className="text-sm font-bold text-secondary uppercase tracking-wide drop-shadow-md">{topper.achievement}</p>
                  </div>

                  {/* Hover Overlay with Marks and Quote */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-center p-8 z-20">
                    <div className="bg-secondary px-6 py-2 rounded-full mb-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-[50ms] shadow-lg border-2 border-white/20">
                      <span className="font-bold text-white text-xl">Marks: {topper.score}</span>
                    </div>

                    <p className="text-white text-base md:text-lg italic leading-relaxed relative transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100 font-medium">
                      <span className="text-5xl text-white/20 absolute -top-6 -left-3 font-serif">"</span>
                      <span className="relative z-10">{topper.quote}</span>
                    </p>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Campus Life Scrolling Gallery Section */}
      <section className="py-20 bg-primary-dark overflow-hidden relative">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-light/20 rounded-full blur-3xl"></div>
        
        <motion.div 
          className="container mx-auto px-4 mb-12 text-center relative z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Campus Life</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white font-heading">Glimpses of Mount Summer Convent School</h3>
        </motion.div>
        
        <div className="relative w-full overflow-hidden z-10 flex">
          <motion.div 
            className="flex gap-6 whitespace-nowrap px-3 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          >
            {/* First set of images */}
            {[1, 2, 3, 4, 5].map((num) => (
              <img 
                key={`img1-${num}`} 
                src={`./img${num}.jpg`} 
                alt={`Campus Life ${num}`} 
                className="w-72 h-52 md:w-96 md:h-64 object-cover rounded-2xl shadow-xl border-2 border-white/10 shrink-0 hover:scale-[1.02] transition-transform duration-300"
              />
            ))}
            {/* Duplicated set for seamless loop */}
            {[1, 2, 3, 4, 5].map((num) => (
              <img 
                key={`img2-${num}`} 
                src={`./img${num}.jpg`} 
                alt={`Campus Life ${num}`} 
                className="w-72 h-52 md:w-96 md:h-64 object-cover rounded-2xl shadow-xl border-2 border-white/10 shrink-0 hover:scale-[1.02] transition-transform duration-300"
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* News & Announcements */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-slate-200 pb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Stay Updated</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading">Latest News & Announcements</h3>
            </div>
            <button 
              onClick={() => setShowAllNews(true)}
              className="mt-4 md:mt-0 text-primary font-semibold flex items-center gap-1 hover:text-primary-light transition-colors group"
            >
              View All News <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {newsData.map((news, index) => (
              <motion.div 
                key={news.id} 
                className="bg-slate-50 rounded-2xl p-8 transition-all duration-300 group relative overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/20 rounded-2xl transition-colors duration-300 pointer-events-none z-10"></div>
                
                <div className="relative z-20 flex items-center gap-2 text-primary font-medium text-sm mb-4">
                  <Calendar size={16} />
                  <span>{news.date}</span>
                </div>
                <h4 className="relative z-20 text-xl font-bold mb-3 font-heading text-slate-900 group-hover:text-primary transition-colors">{news.title}</h4>
                <p className="relative z-20 text-slate-600 line-clamp-3 mb-6">
                  {news.description}
                </p>
                <MagneticWrapper className="relative z-20 w-max">
                  <button 
                    onClick={() => setSelectedNews(news)}
                    className="flex items-center gap-2 text-sm font-bold text-slate-800 group-hover:text-primary transition-colors"
                  >
                    Read More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </MagneticWrapper>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        
        <motion.div 
          className="container mx-auto px-4 text-center relative z-10"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 text-white">Ready to shape your child's future?</h2>
          <p className="text-xl text-primary-200 mb-10 max-w-2xl mx-auto text-slate-200">
            Join the Mount Summer family and give your child the foundation they need to succeed in life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <MagneticWrapper>
              <Link to="/admissions" className="bg-secondary text-primary font-bold py-4 px-10 rounded-full hover:bg-secondary-light transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] block">
                Apply Now
              </Link>
            </MagneticWrapper>
            <MagneticWrapper>
              <Link to="/contact" className="bg-primary-dark text-white font-bold py-4 px-10 rounded-full hover:bg-slate-800 border border-primary-light transition-all block">
                Schedule a Visit
              </Link>
            </MagneticWrapper>
          </div>
        </motion.div>
      </section>

      {/* News Modal */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNews(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto z-10"
            >
              <button 
                onClick={() => setSelectedNews(null)}
                className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="flex items-center gap-2 text-secondary font-bold text-sm mb-6 bg-secondary/10 w-fit px-4 py-2 rounded-full">
                <Calendar size={18} />
                <span>{selectedNews.date}</span>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold font-heading text-slate-900 mb-6 leading-tight">
                {selectedNews.title}
              </h3>
              
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-4">
                <p className="text-lg font-medium text-slate-700">{selectedNews.description}</p>
                <p>
                  At Mount Summer Convent School, we believe in keeping our community informed and engaged. 
                  This announcement is part of our ongoing commitment to transparency and excellence in communication. 
                  Please note the dates and times mentioned and ensure you are prepared for the upcoming events.
                </p>
                <p>
                  For any further details or questions regarding this announcement, please do not hesitate to contact 
                  the school administration office during working hours or send us an email. Our team is always ready 
                  to assist you.
                </p>
              </div>
              
              <div className="mt-10 pt-6 border-t border-slate-100">
                <button 
                  onClick={() => setSelectedNews(null)}
                  className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary-light transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* All News Modal */}
      <AnimatePresence>
        {showAllNews && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAllNews(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-slate-50 rounded-2xl shadow-2xl p-6 md:p-10 max-w-4xl w-full max-h-[90vh] overflow-y-auto z-10"
            >
              <div className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4">
                <h3 className="text-3xl font-bold font-heading text-slate-900">All News & Announcements</h3>
                <button 
                  onClick={() => setShowAllNews(false)}
                  className="p-2 bg-white shadow-sm hover:bg-slate-100 text-slate-600 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="space-y-6">
                {newsData.map((news) => (
                  <div key={news.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow">
                    <div className="md:w-1/4 shrink-0 border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 md:pr-6">
                      <div className="flex items-center gap-2 text-secondary font-bold text-sm mb-2">
                        <Calendar size={18} />
                        <span>{news.date}</span>
                      </div>
                      <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        Update
                      </span>
                    </div>
                    <div className="md:w-3/4">
                      <h4 className="text-xl font-bold mb-3 font-heading text-slate-900">{news.title}</h4>
                      <p className="text-slate-600 mb-4 leading-relaxed">
                        {news.description}
                      </p>
                      <button 
                        onClick={() => {
                          setShowAllNews(false);
                          setSelectedNews(news);
                        }}
                        className="text-primary font-bold hover:text-secondary transition-colors text-sm flex items-center gap-1"
                      >
                        Read Full Story <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
