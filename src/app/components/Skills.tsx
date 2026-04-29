import { motion } from 'motion/react';

export default function Skills() {

  const technicalSkills = [
    "Java", "JavaScript", "HTML", "CSS", "React",
    "MongoDB", "MySQL", "Git", "VS Code", "Postman"
  ];

  const coreSkills = [
    { name: "Data Structures & Algorithms" },
    { name: "Problem Solving" },
    { name: "OOP Concepts" }
  ];

  const softSkills = [
    { name: "Communication" },
    { name: "Teamwork" },
    { name: "Creativity" },
    { name: "Leadership" }
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-black/20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Technical Skills - Tag Style */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 shadow-lg hover:shadow-cyan-500/40 hover:-translate-y-2 transition-all duration-300"
          >
            <h3 className="text-2xl mb-6 text-cyan-400">Technical Skills</h3>
            <div className="flex flex-wrap gap-3">
              {technicalSkills.map((skill, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.3 }}
                  viewport={{ once: true }}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 rounded-full text-sm text-gray-300 hover:from-cyan-500/30 hover:to-blue-600/30 hover:shadow-lg hover:shadow-cyan-500/30 hover:scale-110 transition-all duration-300 cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Core Skills - Tag Style */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 shadow-lg hover:shadow-cyan-500/40 hover:-translate-y-2 transition-all duration-300"
          >
            <h3 className="text-2xl mb-6 text-cyan-400">Core Skills</h3>
            <div className="space-y-4">
              {coreSkills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 p-3 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-lg hover:from-cyan-500/20 hover:to-blue-600/20 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
                >
                  <span className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex-shrink-0"></span>
                  <span className="text-gray-300">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Soft Skills - Card Style */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 shadow-lg hover:shadow-cyan-500/40 hover:-translate-y-2 transition-all duration-300"
          >
            <h3 className="text-2xl mb-6 text-cyan-400">Soft Skills</h3>
            <div className="grid grid-cols-2 gap-4">
              {softSkills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.2, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-lg hover:from-cyan-500/20 hover:to-blue-600/20 hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-105 transition-all duration-300"
                >
                  <span className="text-gray-300 text-center text-sm">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
