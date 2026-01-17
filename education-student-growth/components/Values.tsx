import React from 'react';
import { motion } from 'framer-motion';
import { Heart, BookOpen, Users, Star } from 'lucide-react';

const Values: React.FC = () => {
  return (
    <motion.section 
      id="values" 
      className="min-h-screen flex items-center bg-white relative py-24 snap-start"
      // Updated Animation: Subtle rise + fade, runs once
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-dark mb-6 tracking-tight">核心价值</h2>
          <p className="text-gray-500 text-lg">我们的工作理念和价值导向，指导着促进会的每一项活动和服务</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1 */}
          <div className="group p-8 rounded-3xl bg-surface border border-transparent hover:border-primary/10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-white text-primary flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <Heart size={32} />
            </div>
            <h3 className="text-xl font-bold text-dark mb-4">以学生为中心</h3>
            <p className="text-gray-500 leading-relaxed">一切工作都围绕学生需求展开，关注学生成长，服务学生发展。</p>
          </div>

          {/* Card 2 */}
          <div className="group p-8 rounded-3xl bg-surface border border-transparent hover:border-primary/10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-white text-primary flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <BookOpen size={32} />
            </div>
            <h3 className="text-xl font-bold text-dark mb-4">学风建设为核心</h3>
            <p className="text-gray-500 leading-relaxed">营造良好学习氛围，促进学风建设，助力学生学业进步。</p>
          </div>

          {/* Card 3 - Fixed Icon */}
          <div className="group p-8 rounded-3xl bg-surface border border-transparent hover:border-primary/10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-white text-primary flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <Users size={32} />
            </div>
            <h3 className="text-xl font-bold text-dark mb-4">师生共建促发展</h3>
            <p className="text-gray-500 leading-relaxed">搭建师生沟通桥梁，促进师生共同参与，推动学院发展。</p>
          </div>

          {/* Card 4 */}
          <div className="group p-8 rounded-3xl bg-surface border border-transparent hover:border-primary/10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-white text-primary flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <Star size={32} />
            </div>
            <h3 className="text-xl font-bold text-dark mb-4">全面提升综合素质</h3>
            <p className="text-gray-500 leading-relaxed">不仅关注学业成绩，更注重学生综合素质和实践能力的培养。</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Values;