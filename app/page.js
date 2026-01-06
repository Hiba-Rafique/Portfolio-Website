"use client"
import Header from "@/components/Header";
import StarBackground from "@/components/StarBackground";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative flex flex-col flex-1 w-screen h-screen bg-black overflow-hidden">
      <StarBackground/>
      <Header/>

      {/* Main Intro */}
      <div
        className={`text-white mt-8 sm:mt-12 md:mt-20 mx-4 sm:mx-8 md:mx-20 mb-6 sm:mb-8 md:mb-10 h-auto sm:h-48 md:h-60 text-3xl sm:text-4xl md:text-6xl font-extrabold p-3 sm:p-4 md:p-6 
                    z-10 relative montserrat-font transition-all duration-1000 ease-out
                    ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                    animate-float text-center sm:text-left`}
      >
        Hi! <br className="sm:hidden"/>
        I'm   
        <span className="text-gray-600 text-4xl sm:text-5xl md:text-7xl animate-pulse ml-2 sm:ml-3">H</span>
        iba, <br/>
        <span className="text-2xl sm:text-3xl md:text-5xl">Web Developer</span>
      </div>   

      {/* Explore Button */}
      <div className="flex justify-center mt-6">
        <Link href ="/about"
          className={`border-white border-2 montserrat-font px-4 sm:px-6 md:px-7 py-2 sm:py-3 text-xl sm:text-2xl md:text-3xl
                      transition transform duration-300 hover:bg-white hover:text-black
                      hover:scale-105 cursor-pointer z-10 animate-float
                      ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          Explore
        </Link>
      </div>
    </div>
  );
}
