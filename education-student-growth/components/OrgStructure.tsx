import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';
import { DEPARTMENTS } from '../constants';
import { Department } from '../types';

interface OrgStructureProps {
  onModalStateChange: (isOpen: boolean) => void;
}

const OrgStructure: React.FC<OrgStructureProps> = ({ onModalStateChange }) => {
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  const handleSelect = (dept: Department) => {
    setSelectedDept(dept);
    onModalStateChange(true);
  };

  const handleClose = () => {
    setSelectedDept(null);
    onModalStateChange(false);
  };

  // Separate Secretariat/Presidium and other departments
  const secretariat = DEPARTMENTS.find(d => d.id === 'secretariat');
  const presidium = DEPARTMENTS.find(d => d.id === 'presidium');
  const otherDepts = DEPARTMENTS.filter(d => d.id !== 'secretariat' && d.id !== 'presidium');

  return (
    <motion.section 
      id="org-structure" 
      className="py-24 bg-surface relative min-h-screen flex flex-col items-center justify-center snap-start"
      // Updated Animation: Subtle rise + fade, runs once
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-dark mb-4">组织架构</h2>
          <p className="text-gray-500">秘书处统筹协调，各部门协同并进</p>
        </div>

        {/* Mind Map Layout */}
        <div className="flex flex-col items-center gap-12 w-full">
            
            {/* Level 1: Leadership (Presidium) */}
            {presidium && (
                <div className="relative group">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSelect(presidium)}
                        className="relative z-10 w-64 p-6 bg-white rounded-2xl shadow-lg border-2 border-primary/20 hover:border-primary transition-colors flex flex-col items-center gap-3"
                    >
                         <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                            <presidium.icon size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-dark">{presidium.name}</h3>
                            <p className="text-sm text-gray-500">{presidium.leaders}</p>
                        </div>
                    </motion.button>
                     {/* Line down */}
                    <div className="absolute top-full left-1/2 w-0.5 h-12 bg-gray-300 -translate-x-1/2"></div>
                </div>
            )}

          {/* Level 2: Core Hub (Secretariat) */}
          {secretariat && (
            <div className="relative group">
               {/* Connecting Line from top is handled by previous element */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelect(secretariat)}
                className="relative z-10 w-80 p-8 bg-white rounded-2xl shadow-xl border-2 border-primary hover:bg-primary hover:text-white transition-all duration-300 flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center group-hover:bg-white/20 group-hover:text-white transition-colors">
                  <secretariat.icon size={32} />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-1">{secretariat.name}</h3>
                  <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full uppercase tracking-wider group-hover:bg-white/20 group-hover:text-white">
                    核心枢纽
                  </span>
                </div>
              </motion.button>
              
              {/* Vertical Line Down to Children Container */}
              <div className="absolute top-full left-1/2 w-0.5 h-12 bg-gray-300 -translate-x-1/2"></div>
            </div>
          )}

          {/* Level 3: Other Departments */}
          <div className="flex flex-wrap justify-center gap-6 w-full pt-12 relative">
             {/* 
                We remove the central horizontal line here.
                Instead, each child draws its own connecting lines.
             */}
             
            {otherDepts.map((dept, index) => {
              const isFirst = index === 0;
              const isLast = index === otherDepts.length - 1;

              return (
                <div key={dept.id} className="relative flex flex-col items-center">
                   {/* 
                      Connectors System:
                      1. Vertical Line Up: connects card to the "bus" line level.
                      2. Horizontal Lines: act as the "bus" connecting siblings.
                      Only visible on md+ screens to preserve tree structure.
                   */}
                   
                   {/* Vertical Riser */}
                   <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-gray-300"></div>
                   
                   {/* Horizontal Bus Segments */}
                   <div className="hidden md:block">
                     {/* Left Segment: connects to left sibling (hidden for first item) */}
                     {!isFirst && (
                        <div className="absolute -top-12 left-0 w-1/2 h-0.5 bg-gray-300"></div>
                     )}
                     {/* Right Segment: connects to right sibling (hidden for last item) */}
                     {!isLast && (
                        <div className="absolute -top-12 right-0 w-1/2 h-0.5 bg-gray-300"></div>
                     )}
                   </div>
                   
                   <motion.button
                      whileHover={{ y: -5 }}
                      onClick={() => handleSelect(dept)}
                      className="w-40 p-5 bg-white rounded-xl shadow-md border border-gray-100 hover:border-primary/50 hover:shadow-lg transition-all flex flex-col items-center gap-3 h-full relative z-10"
                    >
                      <div className="w-10 h-10 bg-surface rounded-lg flex items-center justify-center text-gray-600">
                        <dept.icon size={20} />
                      </div>
                      <h4 className="font-bold text-dark">{dept.name}</h4>
                    </motion.button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedDept && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
             {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="absolute inset-0 bg-black/40 backdrop-blur-md"
            />
            
            {/* Card */}
            <motion.div 
              layoutId={`card-${selectedDept.id}`}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden z-[101]"
            >
              <div className="bg-primary/5 p-8 flex items-start justify-between">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary">
                        <selectedDept.icon size={40} />
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-dark">{selectedDept.name}</h3>
                        <p className="text-gray-500 mt-1">负责人: {selectedDept.leaders}</p>
                    </div>
                </div>
                <button onClick={handleClose} className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors">
                    <X size={20} className="text-gray-500" />
                </button>
              </div>
              
              <div className="p-8">
                <div className="mb-8">
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">部门职能</h4>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        {selectedDept.description}
                    </p>
                </div>

                {selectedDept.duties && (
                    <div>
                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">主要工作</h4>
                        <div className="grid grid-cols-2 gap-4">
                            {selectedDept.duties.map((duty, idx) => (
                                <div key={idx} className="flex items-center gap-3 p-3 bg-surface rounded-lg">
                                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                                        <ChevronRight size={14} className="text-primary" />
                                    </div>
                                    <span className="font-medium text-gray-700">{duty}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                    <span>成员人数: {selectedDept.memberCount}人</span>
                    <button className="text-primary font-medium hover:underline">查看详细名册 &rarr;</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default OrgStructure;