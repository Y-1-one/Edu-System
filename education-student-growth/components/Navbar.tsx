import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: '首页', href: '#home' },
    { name: '组织架构', href: '#org-structure' },
    { name: '关于我们', href: '#about' },
    { name: '核心价值', href: '#values' },
    { name: '部门入口', href: '#dept-login' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm border-b border-gray-100' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-xl text-dark">
            <span className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-sm">人</span>
            <span>人文教育学院</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
            {links.map(link => (
                <a 
                    key={link.name} 
                    href={link.href}
                    className="text-sm font-medium text-gray-600 hover:text-primary transition-colors relative group"
                >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </a>
            ))}
        </div>
        
        {/* Mobile Menu Button (simplified) */}
        <button className="md:hidden text-dark">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;