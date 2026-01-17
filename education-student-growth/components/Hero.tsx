import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <motion.section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center bg-white pt-20 snap-start"
      // Updated Animation: More stable, less movement
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 text-center z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-dark tracking-tight mb-6 animate-fade-in">
          学生成长促进会
        </h1>
        <p className="text-xl md:text-2xl text-gray-500 font-light mb-10 max-w-2xl mx-auto animate-slide-up">
          西安欧亚学院人文教育学院 · 赋能每一位学子的成长之路
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <a href="#about" className="px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-secondary transition-colors shadow-lg shadow-primary/30">
            了解我们
          </a>
          <a href="#dept-login" className="px-8 py-4 bg-transparent border border-gray-200 text-dark rounded-full font-medium hover:bg-surface transition-colors flex items-center justify-center gap-2 group">
            部门入口
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
      
      {/* Decorative Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-[-100px] w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow"></div>
        <div className="absolute bottom-20 left-[-100px] w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow" style={{ animationDelay: '2s'}}></div>
      </div>
    </motion.section>
  );
};

export default Hero;