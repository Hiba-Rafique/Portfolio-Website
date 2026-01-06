"use client"
import Link from "next/link";
import { useState } from "react";

export default function Header(){
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="mb-5 bg-black w-full h-auto min-h-[60px] border-b-2 border-white p-2 sm:p-3 flex items-center justify-between sm:justify-center z-10 relative">
      {/* Mobile menu button */}
      <button 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="sm:hidden text-white p-2 focus:outline-none"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isMenuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Desktop navigation */}
      <div className="hidden sm:flex items-center justify-center space-x-2 sm:space-x-4">
        <Link href="/about" className="button text-white cursor-pointer montserrat-font text-sm sm:text-base">About</Link>
        <Link href="/" className="button text-white cursor-pointer montserrat-font text-sm sm:text-base">Home</Link>
        <Link href="/projects" className="button text-white cursor-pointer montserrat-font text-sm sm:text-base">Projects</Link>
      </div>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div className="sm:hidden absolute top-full left-0 w-full bg-black border-b-2 border-white flex flex-col space-y-2 p-4">
          <Link 
            href="/about" 
            className="button text-white cursor-pointer montserrat-font text-base w-full text-center"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link 
            href="/" 
            className="button text-white cursor-pointer montserrat-font text-base w-full text-center"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            href="/projects" 
            className="button text-white cursor-pointer montserrat-font text-base w-full text-center"
            onClick={() => setIsMenuOpen(false)}
          >
            Projects
          </Link>
        </div>
      )}
    </div>
  );
}