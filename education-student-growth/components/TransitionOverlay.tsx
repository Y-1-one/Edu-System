import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TransitionOverlayProps {
  isVisible: boolean;
  deptName: string;
}

const TransitionOverlay: React.FC<TransitionOverlayProps> = ({ isVisible, deptName }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-primary text-white"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="text-center px-6"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">欢迎您</h2>
            <p className="text-xl md:text-2xl font-light opacity-90">
              即将进入 <span className="font-bold text-yellow-300 mx-1">{deptName}</span> 部门工作台
            </p>
            <motion.div 
              className="mt-12 w-16 h-1 bg-white/30 rounded-full overflow-hidden mx-auto"
            >
               <motion.div 
                 className="h-full bg-white"
                 initial={{ width: 0 }}
                 animate={{ width: "100%" }}
                 // Duration set to 2.8s to ensure it completes visually just before the 3s logic timeout
                 transition={{ duration: 2.8, ease: "easeInOut" }}
               />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TransitionOverlay;