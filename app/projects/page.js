import Header from "@/components/Header";
import StarBackground from "@/components/StarBackground";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export default function Projects() {
  const projects = [
    { 
      name: "Study Escape Room Game", 
      github: "https://github.com/Hiba-Rafique/StudyEscapeRoom", 
      description: "A puzzle game that tests your brain while you procrastinate." 
    },
    { 
      name: "Legal Case Management System", 
      github: "https://github.com/Hiba-Rafique/LegalCaseManagementSystem", 
      description: "Keeping lawyers slightly less stressed, one case at a time." 
    },
    { 
      name: "Ambulance Routing System", 
      github: "https://github.com/Hiba-Rafique/Ambulance_Routing", 
      description: "Because saving lives should be fast." 
    },
    { 
      name: "Moodify", 
      github: "https://github.com/Zaina-Zia/Moodify", 
      description: "Music for your mood." 
    },
    { 
      name: "Food Delivery App", 
      github: "https://github.com/Hiba-Rafique/BurgiesDeliveryApp", 
      description: "Making food delivery easier on both ends." 
    },
    { 
      name: "Bankchain", 
      github: "https://github.com/M-Kaif-Malik/bankchain-frontend", 
      description: "Blockchain meets banking, a culmination of security" 
    },
  ];

  return (
    <div className="relative flex flex-col w-screen min-h-screen bg-black overflow-hidden">
      <StarBackground />
      <Header />

      {/* Page one-liner */}
      <div className="text-center text-white mt-16 sm:mt-20 md:mt-24 lg:mt-32 mb-8 sm:mb-12 px-4 sm:px-6 md:px-8 lg:px-20">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold animate-fadeIn max-w-4xl mx-auto">
          Projects I've worked on
        </h1>
      </div>

      {/* Projects Grid */}
      <div className="px-4 sm:px-6 md:px-8 lg:px-20 z-10 max-w-7xl mx-auto pb-16 sm:pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {projects.map((project, i) => (
            <AnimateOnScroll key={i} delay={i * 100}>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group block px-5 sm:px-6 py-5 sm:py-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl sm:rounded-2xl text-white text-center
                          transform transition-all duration-500 hover:scale-105 hover:shadow-2xl
                          hover:bg-white/20 hover:border-white/40 animate-fadeIn h-full"
              >
                <div className="space-y-3">
                  <div className="text-lg sm:text-xl md:text-2xl font-semibold leading-tight">{project.name}</div>
                  <div className="text-gray-300 text-sm sm:text-base leading-relaxed">{project.description}</div>
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 text-gray-300 text-sm font-medium flex items-center justify-center space-x-2">
                    <span>View on</span>
                    <span className="font-bold">GitHub</span>
                    <span>→</span>
                  </div>
                </div>
              </a>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}
