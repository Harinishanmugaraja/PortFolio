import { motion } from 'motion/react';
import { Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: "AI Chatbot – Full Stack Web Application",
      description: [
        "Real-time chatbot using Socket.io",
        "OpenRouter API integration",
        "React frontend with typing animation",
        "Node.js + Express backend"
      ],
      techStack: ["React", "Node.js", "Socket.io", "Express", "Axios", "OpenRouter API"],
      github: "https://github.com/Harinishanmugaraja/Chatbot.git"
    },
    {
      title: "Job Application Tracker",
      description: [
        "Full-stack job tracking system",
        "Role-based authentication",
        "Real-time status updates",
        "Interview scheduling system"
      ],
      techStack: ["Full Stack", "Authentication", "Real-time", "3-tier Architecture"],
      github: "https://github.com/Harinishanmugaraja/JobJourney.git"
    }
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl p-8 border border-cyan-500/20 shadow-lg hover:shadow-cyan-500/40 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
            >
              <h3 className="text-2xl mb-4 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                {project.title}
              </h3>

              <ul className="space-y-2 mb-4">
                {project.description.map((item, i) => (
                  <li key={i} className="text-gray-300 flex items-start text-sm">
                    <span className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mb-6">
                <p className="text-xs text-gray-400 mb-2">Tech Stack:</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-xs text-cyan-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/60 hover:scale-105 transition-all duration-300 relative overflow-hidden group/btn"
              >
                <Github className="w-5 h-5 relative z-10" />
                <span className="relative z-10">View on GitHub</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
