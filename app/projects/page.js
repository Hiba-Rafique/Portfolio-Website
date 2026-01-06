import Header from "@/components/Header";
import StarBackground from "@/components/StarBackground";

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
      <div className="text-center text-white mt-16 sm:mt-20 md:mt-24 mb-8 sm:mb-10 px-4 text-2xl sm:text-3xl font-bold animate-fadeIn">
        Projects I've worked on
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 px-4 sm:px-6 md:px-20 z-10 max-w-7xl mx-auto mb-20">
        {projects.map((project, i) => (
          <a
            key={i}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`group block px-4 sm:px-6 py-4 sm:py-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl sm:rounded-2xl text-white text-center
                        transform transition duration-500 hover:scale-105 hover:shadow-2xl
                        hover:bg-white/20 animate-fadeIn`}
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="text-lg sm:text-xl font-semibold mb-2">{project.name}</div>
            <div className="text-gray-300 text-sm sm:text-base mb-2">{project.description}</div>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-gray-300 text-sm">
              GitHub →
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
