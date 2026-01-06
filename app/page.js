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
        className={`text-white mt-20 ml-20 mr-20 mb-10 h-60 text-6xl font-extrabold p-3 
                    z-10 relative montserrat-font transition-all duration-1000 ease-out
                    ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                    animate-float`}
      >
        Hi! <br/>
        I'm   
        <span className="text-gray-600 text-7xl animate-pulse ml-3">H</span>
        iba, <br/>
        Web Developer
      </div>   

      {/* Explore Button */}
      <div className="flex justify-center mt-6">
        <Link href ="/about"
          className={`border-white border-2 montserrat-font px-7 py-3 text-3xl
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
