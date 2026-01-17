import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "四季人文 · 冬季艺术季",
    description: "文体部牵头打造“今晚不打YOUNG”音乐节与草坪音乐会，释放青春活力，营造沉浸式人文艺术氛围"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "四季人文 · 学术季",
    description: "学习部汇聚行业专家，展示项目式学习成果，搭建师生对话桥梁，推动从学习者向行动者蜕变"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "学雷锋 · 志愿行",
    description: "志愿服务部开展校园公益回收、儿童大地艺术节服务，以实际行动践行雷锋精神，传递社会关爱"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "年度表彰 · 榜样引领",
    description: "秘书处隆重举办年度表彰典礼，聚焦学业优异与创新创业，树立优秀标杆，激发全院进取意识"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "人文“芝士”空间",
    description: "生活部优化自习室管理，开通“芝士小巴”服务，全方位改善学习环境，保障学生权益"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "成长故事征集",
    description: "宣传部全方位记录活动亮点，深度挖掘优秀学生案例，传播人文学子风采，营造积极校园文化"
  }
];

const About: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  return (
    <motion.section 
      id="about" 
      className="min-h-screen flex items-center bg-surface overflow-hidden py-24 snap-start"
      // Updated Animation: Subtle scale and opacity
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 h-full">
          
          {/* Left Side: Carousel */}
          <div className="w-full lg:w-1/2 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl group">
             <AnimatePresence mode="wait">
                  <motion.div
                      key={currentIndex}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7 }}
                      className="absolute inset-0 w-full h-full"
                  >
                      <img 
                          src={SLIDES[currentIndex].image} 
                          alt={SLIDES[currentIndex].title} 
                          className="w-full h-full object-cover"
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      
                      {/* Text Content Overlay */}
                      <div className="absolute bottom-0 left-0 p-8 w-full text-white">
                          <motion.div
                              initial={{ y: 20, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ delay: 0.3 }}
                          >
                              <h3 className="text-2xl font-bold mb-2">{SLIDES[currentIndex].title}</h3>
                              <p className="text-white/80 text-sm font-medium">{SLIDES[currentIndex].description}</p>
                          </motion.div>
                      </div>
                  </motion.div>
             </AnimatePresence>

             {/* Carousel Controls */}
             <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors opacity-0 group-hover:opacity-100">
                  <ChevronLeft size={24} />
             </button>
             <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors opacity-0 group-hover:opacity-100">
                  <ChevronRight size={24} />
             </button>

             {/* Dots */}
             <div className="absolute top-6 right-6 flex gap-2">
                  {SLIDES.map((_, idx) => (
                      <button
                          key={idx}
                          onClick={() => setCurrentIndex(idx)}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-6 bg-primary' : 'bg-white/50 hover:bg-white'}`}
                      />
                  ))}
             </div>

             {/* Decorative element */}
             <div className="absolute -z-10 top-10 -right-10 w-full h-full bg-primary/10 rounded-3xl blur-2xl"></div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary font-semibold rounded-full text-sm mb-6">
              关于我们
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-dark mb-8 leading-tight">
              赋能成长 <br/>
              <span className="text-primary">共创卓越未来</span>
            </h2>
            
            <div className="space-y-6 text-lg text-gray-600">
                <p>
                    <strong className="text-dark">西安欧亚学院人文教育学院学生成长促进会</strong>是学院核心学生组织，作为连接学院与学生的关键纽带，我们始终秉持“以学生为中心”的理念，致力于构建全方位、多层次的成长支持体系。
                </p>
                <p>
                    我们统筹协调六大职能部门，深耕校园文化建设与学术学风营造。通过打造<strong className="text-dark">“四季人文”</strong>系列品牌活动、常态化志愿服务及权益保障机制，我们为学生提供实践锻炼的平台与自我实现的舞台，助力每一位人文学子提升综合素质，成长为具有国际视野和社会责任感的卓越青年。
                </p>
            </div>

            {/* Key stats row */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-gray-200">
                <div>
                    <div className="text-3xl font-bold text-dark mb-1">6</div>
                    <div className="text-sm text-gray-500">核心部门</div>
                </div>
                <div>
                    <div className="text-3xl font-bold text-dark mb-1">5000+</div>
                    <div className="text-sm text-gray-500">服务学生</div>
                </div>
                 <div>
                    <div className="text-3xl font-bold text-dark mb-1">20+</div>
                    <div className="text-sm text-gray-500">品牌项目</div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
};

export default About;