import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Quote as QuoteIcon, Sparkles } from 'lucide-react';
import { QUOTES, DEPARTMENTS } from '../constants';
import TransitionOverlay from './TransitionOverlay';

interface DeptEntryProps {
  onLoginSuccess: (deptName: string) => void;
}

const DeptEntry: React.FC<DeptEntryProps> = ({ onLoginSuccess }) => {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [selectedDeptId, setSelectedDeptId] = useState('');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [progressKey, setProgressKey] = useState(0);

  // Initialize with a random quote
  useEffect(() => {
    setCurrentQuoteIndex(Math.floor(Math.random() * QUOTES.length));
  }, []);

  // Timer for random rotation
  useEffect(() => {
    const duration = 6000; // 6 seconds per quote
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prev) => {
        let next = Math.floor(Math.random() * QUOTES.length);
        // Ensure we don't show the same quote twice in a row
        while (next === prev && QUOTES.length > 1) {
          next = Math.floor(Math.random() * QUOTES.length);
        }
        return next;
      });
      // Increment key to reset progress bar animation
      setProgressKey(prev => prev + 1);
    }, duration);

    return () => clearInterval(interval);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDeptId) return;

    const dept = DEPARTMENTS.find(d => d.id === selectedDeptId);
    if (dept) {
        setIsTransitioning(true);
        // Simulate loading/transition time - set to 3 seconds as requested
        setTimeout(() => {
            setIsTransitioning(false);
            onLoginSuccess(dept.name);
        }, 3000);
    }
  };

  const selectedDeptName = DEPARTMENTS.find(d => d.id === selectedDeptId)?.name || '';

  return (
    <>
    <TransitionOverlay isVisible={isTransitioning} deptName={selectedDeptName} />
    
    <motion.section 
      id="dept-login" 
      className="relative min-h-screen flex items-center justify-center py-20 px-4 bg-surface overflow-hidden snap-start"
      // Updated Animation: Subtle opacity fade only
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      
      {/* GLOBAL BACKGROUND: Unifying atmosphere */}
      <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[100px] animate-pulse-slow"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[100px] animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
      </div>

      {/* MAIN UNIFIED CARD */}
      <div className="relative z-10 w-full max-w-6xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row min-h-[650px] border border-white/50">
        
        {/* LEFT SIDE: Dynamic Quotes */}
        <div className="w-full lg:w-5/12 relative bg-gradient-to-br from-primary via-[#0062c4] to-[#004e9c] flex flex-col justify-center items-center p-8 lg:p-12 text-white overflow-hidden">
            
            {/* Animated Shapes inside Left Side */}
            <motion.div 
                animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-24 -left-24 w-80 h-80 bg-white/10 rounded-full blur-3xl mix-blend-overlay"
            />
            <motion.div 
                animate={{ 
                    scale: [1, 1.3, 1],
                    rotate: [0, -60, 0],
                    x: [0, 30, 0]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl mix-blend-overlay"
            />
            
            {/* Texture/Pattern Overlay */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            {/* Quote Card */}
            <div className="relative z-10 w-full max-w-sm">
                <div className="backdrop-blur-md bg-white/10 rounded-3xl p-8 border border-white/20 shadow-lg relative overflow-hidden group hover:bg-white/15 transition-colors duration-500">
                    <QuoteIcon size={32} className="text-yellow-300 opacity-90 mb-6" />
                    
                    <div className="h-40 flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentQuoteIndex}
                                initial={{ opacity: 0, y: 15, filter: "blur(5px)" }}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                exit={{ opacity: 0, y: -15, filter: "blur(5px)" }}
                                transition={{ duration: 0.5 }}
                                className="w-full"
                            >
                                <p className="text-2xl font-serif font-medium leading-relaxed text-white drop-shadow-sm">
                                    {QUOTES[currentQuoteIndex]?.text}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden mt-6">
                        <motion.div 
                            key={progressKey}
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 6, ease: "linear" }}
                            className="h-full bg-yellow-400"
                        />
                    </div>
                </div>

                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-center mt-8 text-white/70 text-sm font-medium tracking-wide"
                >
                    赋能成长 · 共创未来
                </motion.p>
            </div>
        </div>

        {/* RIGHT SIDE: Login Form */}
        <div className="w-full lg:w-7/12 bg-white flex items-center justify-center p-8 lg:p-24 relative">
            
            {/* Visual Bridge: Light leak from the left */}
            <div className="absolute top-0 left-0 bottom-0 w-24 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none"></div>

            <div className="w-full max-w-md relative z-10">
                <div className="mb-10">
                    <h2 className="text-3xl font-bold text-dark mb-2">部门工作台</h2>
                    <div className="h-1.5 w-16 bg-gradient-to-r from-primary to-secondary rounded-full mb-4"></div>
                    <p className="text-gray-500">欢迎回来，请登录您的部门账户</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="group">
                        <label className="block text-sm font-medium text-gray-700 mb-2 group-focus-within:text-primary transition-colors">所属部门</label>
                        <div className="relative">
                            <select 
                                value={selectedDeptId}
                                onChange={(e) => setSelectedDeptId(e.target.value)}
                                className="w-full px-5 py-4 rounded-xl bg-surface hover:bg-surface-hover border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all appearance-none cursor-pointer text-dark font-medium"
                                required
                            >
                                <option value="" disabled>请选择您的部门</option>
                                {DEPARTMENTS.map(dept => (
                                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                                ))}
                            </select>
                             <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400 group-focus-within:text-primary transition-colors">
                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                            </div>
                        </div>
                    </div>

                    <div className="group">
                        <label className="block text-sm font-medium text-gray-700 mb-2 group-focus-within:text-primary transition-colors">访问密码</label>
                        <input 
                            type="password"
                            placeholder="请输入部门密码"
                            className="w-full px-5 py-4 rounded-xl bg-surface hover:bg-surface-hover border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-medium"
                        />
                    </div>

                    <button 
                        type="submit"
                        disabled={!selectedDeptId}
                        className="w-full py-4 mt-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-secondary hover:shadow-lg hover:shadow-primary/30 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group overflow-hidden relative"
                    >
                        {/* Button Shine Effect */}
                        <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[25deg] group-hover:animate-[shine_1s_ease-in-out]"></div>
                        <span>进入系统</span>
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="mt-8 flex items-center justify-center gap-4">
                     <div className="h-px bg-gray-200 w-full"></div>
                     <span className="text-xs text-gray-400 whitespace-nowrap">遇到问题？</span>
                     <div className="h-px bg-gray-200 w-full"></div>
                </div>
                
                <div className="mt-4 text-center">
                    <a href="#" className="text-sm font-medium text-gray-500 hover:text-primary transition-colors">
                        联系技术支持
                    </a>
                </div>
            </div>
        </div>
      </div>
    </motion.section>
    </>
  );
};

export default DeptEntry;