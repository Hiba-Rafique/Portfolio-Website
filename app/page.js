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
    <div className="relative flex flex-col flex-1 w-screen min-h-screen bg-black overflow-hidden">
      <StarBackground/>
      <Header/>

      {/* Main Intro */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-20">
        <div
          className={`text-white w-full max-w-4xl text-center sm:text-left
                      z-10 relative montserrat-font transition-all duration-1000 ease-out
                      ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                      animate-float`}
        >
          <div className="space-y-2 sm:space-y-3">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              Hi! <br className="block sm:hidden"/>
              I'm   
              <span className="text-gray-300 animate-pulse ml-2 sm:ml-3">H</span>
              iba,
            </h1>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Web Developer
            </h2>
          </div>
        </div>
      </div>   

      {/* Explore Button */}
      <div className="flex justify-center pb-8 sm:pb-12 md:pb-16">
        <Link href ="/about"
          className={`border-white border-2 montserrat-font px-6 sm:px-8 py-3 sm:py-4 text-lg sm:text-xl md:text-2xl lg:text-3xl
                      transition transform duration-300 hover:bg-white hover:text-black
                      hover:scale-105 cursor-pointer z-10 animate-float rounded-lg
                      ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          Explore
        </Link>
      </div>
    </div>
  );
}
