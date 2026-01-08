"use client"
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu when clicking outside or on escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMenuOpen && !e.target.closest('.header-container')) {
        setIsMenuOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('click', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="header-container relative mb-5 bg-black w-full h-auto min-h-[60px] border-b-2 border-white p-2 sm:p-3 flex items-center justify-between sm:justify-center z-50">
      {/* Logo/Brand for mobile */}
      <div className="sm:hidden flex items-center">
        <span className="text-white font-bold text-lg montserrat-font">HR</span>
      </div>

      {/* Mobile menu button */}
      <button 
        onClick={handleMenuToggle}
        className="sm:hidden text-white p-2 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-lg transition-all duration-200 hover:bg-white/10"
        aria-label="Toggle menu"
      >
        <div className="w-6 h-6 relative flex flex-col justify-center items-center">
          <span className={`block absolute h-0.5 w-6 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'}`}></span>
          <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block absolute h-0.5 w-6 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'}`}></span>
        </div>
      </button>

      {/* Desktop navigation */}
      <nav className="hidden sm:flex items-center justify-center space-x-2 sm:space-x-4">
        <Link href="/about" className="button text-white cursor-pointer montserrat-font text-sm sm:text-base hover:bg-white/10 px-3 py-2 rounded-lg transition-all duration-200">About</Link>
        <Link href="/" className="button text-white cursor-pointer montserrat-font text-sm sm:text-base hover:bg-white/10 px-3 py-2 rounded-lg transition-all duration-200">Home</Link>
        <Link href="/projects" className="button text-white cursor-pointer montserrat-font text-sm sm:text-base hover:bg-white/10 px-3 py-2 rounded-lg transition-all duration-200">Projects</Link>
      </nav>

      {/* Mobile navigation overlay */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div className="sm:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-40" onClick={handleMenuToggle}></div>
          
          {/* Slide-in menu */}
          <div className="sm:hidden fixed top-0 right-0 h-full w-72 bg-black/95 backdrop-blur-md border-l-2 border-white/20 z-50 transform transition-transform duration-300 ease-in-out">
            <div className="flex flex-col h-full">
              {/* Menu header */}
              <div className="flex items-center justify-between p-4 border-b border-white/20">
                <span className="text-white font-bold text-lg montserrat-font">Menu</span>
                <button 
                  onClick={handleMenuToggle}
                  className="text-white p-2 hover:bg-white/10 rounded-lg transition-all duration-200"
                  aria-label="Close menu"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {/* Navigation links */}
              <nav className="flex flex-col p-4 space-y-2">
                <Link 
                  href="/about" 
                  className="text-white montserrat-font text-lg px-4 py-3 rounded-lg hover:bg-white/10 transition-all duration-200 flex items-center space-x-3"
                  onClick={handleLinkClick}
                >
                  <span className="text-white/60">→</span>
                  <span>About</span>
                </Link>
                <Link 
                  href="/" 
                  className="text-white montserrat-font text-lg px-4 py-3 rounded-lg hover:bg-white/10 transition-all duration-200 flex items-center space-x-3"
                  onClick={handleLinkClick}
                >
                  <span className="text-white/60">→</span>
                  <span>Home</span>
                </Link>
                <Link 
                  href="/projects" 
                  className="text-white montserrat-font text-lg px-4 py-3 rounded-lg hover:bg-white/10 transition-all duration-200 flex items-center space-x-3"
                  onClick={handleLinkClick}
                >
                  <span className="text-white/60">→</span>
                  <span>Projects</span>
                </Link>
              </nav>
              
              {/* Menu footer */}
              <div className="mt-auto p-4 border-t border-white/20">
                <p className="text-white/60 text-sm text-center">Hiba Rafique Portfolio</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}