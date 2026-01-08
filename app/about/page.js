import Header from "@/components/Header";
import StarBackground from "@/components/StarBackground";
import AnimateOnScroll from "@/components/AnimateOnScroll"; 
import Link from "next/link";

export default function About() {
  const skills = [
    "C++","Python","React.js","Next.js","Spring Boot","Flutter",
    "Laravel","n8n automation","Node.js","MongoDB","Supabase","Tailwind CSS","FastAPI","Flask","Java"
  ];

  return (
    <div className="relative flex flex-col w-screen min-h-screen bg-black overflow-hidden">
      <StarBackground />
      <Header />

      {/* Heading Section */}
      <AnimateOnScroll>
        <div className="flex flex-col items-center text-center px-4 sm:px-6 md:px-8 lg:px-20 mt-12 sm:mt-16 md:mt-20 lg:mt-24 mb-8 sm:mb-12 z-10">
          <div className="text-white max-w-4xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">Hi, I'm Hiba</h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed">
              Web developer specializing in modern frontend and backend development 
              (kinda don't like frontend though)
            </p>
          </div>
        </div>
      </AnimateOnScroll>

      {/* Story Section */}
      <AnimateOnScroll delay={100}>
        <section className="mt-12 sm:mt-16 md:mt-20 px-4 sm:px-6 md:px-8 lg:px-20 text-white space-y-4 sm:space-y-6 z-10 max-w-4xl mx-auto">
          <p className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">I started learning programming in C++ and Python around when I began university.</p>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
            Over time, I explored frontend development with React and Next.js, 
            and backend with Spring Boot, Flask, FastAPI, and Laravel. I also 
            enjoy working with Node.js, n8n, Tailwind CSS, MongoDB, and Supabase.
          </p>
        </section>
      </AnimateOnScroll>

      {/* Skills Heading */}
      <AnimateOnScroll delay={200}>
        <div className="mt-16 sm:mt-20 md:mt-24 px-4 sm:px-6 md:px-8 lg:px-20 z-10 text-white text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 relative inline-block">
            My Skills
            <span className="absolute left-0 -bottom-2 w-16 sm:w-20 h-1 bg-gray-500 rounded-full animate-pulse"></span>
          </h2>
          <p className="text-gray-400 mt-3 sm:mt-4 text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl mx-auto">
            Technologies I love to work with, although I'm always exploring new things!
          </p>
        </div>
      </AnimateOnScroll>

      {/* Skills Grid */}
      <div className="mt-8 sm:mt-12 md:mt-16 px-4 sm:px-6 md:px-8 lg:px-20 z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-6">
          {skills.map((skill, i) => (
            <AnimateOnScroll key={i} delay={i * 100}>
              <div
                className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-5 bg-white/10 backdrop-blur-md border border-white/20 
                          rounded-xl sm:rounded-2xl text-white text-center transform transition duration-300 
                          hover:scale-105 hover:shadow-2xl hover:bg-white/20 text-xs sm:text-sm md:text-base lg:text-lg"
              >
                {skill}
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>


      {/*Project Button Section */}
      <AnimateOnScroll delay={500}>
        <div className="mt-20 sm:mt-24 md:mt-32 mb-16 sm:mb-20 md:mb-24 px-4 sm:px-6 md:px-8 lg:px-20 z-10 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 sm:mb-8">
            Wanna see what I can do?
          </h2>
          <div>
            <Link href="/projects" className="px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 border-2 border-white text-white rounded-lg 
                               hover:bg-white hover:text-black transition transform hover:scale-105 montserrat-font text-sm sm:text-base md:text-lg lg:text-xl">
              View Projects
            </Link>
          </div>
        </div>
      </AnimateOnScroll>
    </div>
  );
}
