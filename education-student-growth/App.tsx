import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OrgStructure from './components/OrgStructure';
import About from './components/About';
import Values from './components/Values';
import DeptEntry from './components/DeptEntry';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDept, setCurrentDept] = useState<string | null>(null);

  // If logged in, show dashboard
  if (currentDept) {
    return (
        <Dashboard 
            deptName={currentDept} 
            onLogout={() => setCurrentDept(null)} 
        />
    );
  }

  return (
    <div className={`relative ${isModalOpen ? 'overflow-hidden' : ''}`}>
      <Navbar />
      
      {/* 
        Apply blur to the main content wrapper when a modal is open 
        Logic: Task 2 - Gaussian blur on non-focused parts
      */}
      <div className={`transition-all duration-500 ${isModalOpen ? 'blur-sm scale-[0.99] brightness-90 pointer-events-none' : ''}`}>
        <Hero />
      </div>

      <div className={isModalOpen ? '' : ''}>
         {/* OrgStructure handles its own modal state to trigger the parent blur */}
         <OrgStructure onModalStateChange={setIsModalOpen} />
      </div>

      <div className={`transition-all duration-500 ${isModalOpen ? 'blur-sm brightness-90' : ''}`}>
        <About />
        <Values />
        <DeptEntry onLoginSuccess={setCurrentDept} />
        
        <footer className="bg-surface py-12 text-center border-t border-gray-200">
            <p className="text-gray-400 text-sm">© 2025 西安欧亚学院人文教育学院学生成长促进会</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
