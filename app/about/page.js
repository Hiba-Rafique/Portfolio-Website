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
        <div className="flex flex-col md:flex-row items-center md:items-start mt-20 px-6 md:px-20 gap-10 z-10">
          <div className="text-white">
            <h1 className="text-5xl font-bold">Hi, I’m Hiba</h1>
            <p className="mt-4 text-lg text-gray-300">
              Web developer specializing in modern frontend and backend development 
              (kinda don't like frontend though)
            </p>
          </div>
        </div>
      </AnimateOnScroll>

      {/* Story Section */}
      <AnimateOnScroll delay={100}>
        <section className="mt-20 px-6 md:px-20 text-white space-y-4 z-1">
          <p>I started learning programming in C++ and Python around when I began university.</p>
          <p>
            Over time, I explored frontend development with React and Next.js, 
            and backend with Spring Boot, Flask, FastAPI, and Laravel. I also 
            enjoy working with Node.js, n8n, Tailwind CSS, MongoDB, and Supabase.
          </p>
        </section>
      </AnimateOnScroll>

      {/* Skills Heading */}
      <AnimateOnScroll delay={200}>
        <div className="mt-20 px-6 md:px-20 z-10 text-white">
          <h2 className="text-4xl font-bold mb-4 relative inline-block">
            My Skills
            <span className="absolute left-0 -bottom-1 w-20 h-1 bg-gray-500 rounded-full animate-pulse"></span>
          </h2>
          <p className="text-gray-400 mt-2">
            Technologies I love to work with, although I'm always exploring new things!
          </p>
        </div>
      </AnimateOnScroll>

      {/* Skills Grid */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 px-6 md:px-20 z-10">
        {skills.map((skill, i) => (
          <AnimateOnScroll key={i} delay={i * 100}>
            <div
              className="px-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 
                        rounded-2xl text-white text-center transform transition duration-300 
                        hover:scale-105 hover:shadow-2xl hover:bg-white/20"
            >
              {skill}
            </div>
          </AnimateOnScroll>
        ))}
      </div>


      {/*Project Button Section */}
      <AnimateOnScroll delay={500}>
        <div className="mt-20 mb-20 px-6 md:px-20 z-10 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Wanna see what I can do?
          </h2>
          <div>
            <Link href="/projects" className="px-8 py-4 border-2 border-white text-white rounded-lg 
                               hover:bg-white hover:text-black transition transform hover:scale-105 montserrat-font">
              View Projects
            </Link>
          </div>
        </div>
      </AnimateOnScroll>
    </div>
  );
}
