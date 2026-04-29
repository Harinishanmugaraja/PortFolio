import { motion } from 'motion/react';

export default function Education() {
  const education = {
    institution: "Bannari Amman Institute of Technology",
    degree: "B.E Computer Science Engineering",
    batch: "2023–2027",
    coursework: ["Data Structures & Algorithms", "Web Development", "Database Management Systems", "Software Engineering"]
  };

  return (
    <section id="education" className="py-20 px-6 bg-black/20">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          Education
        </motion.h2>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-blue-600"></div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative pl-20"
          >
            {/* Timeline Dot */}
            <div className="absolute left-6 top-8 w-5 h-5 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full border-4 border-black shadow-lg shadow-cyan-500/50 animate-pulse"></div>

            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl p-8 border border-cyan-500/20 shadow-lg hover:shadow-cyan-500/40 transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="text-4xl">🎓</div>
                <div>
                  <h3 className="text-2xl text-cyan-400 mb-2">
                    {education.institution}
                  </h3>
                  <p className="text-xl text-gray-300 mb-1">
                    {education.degree}
                  </p>
                  <p className="text-lg text-gray-400">
                    {education.batch}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-cyan-500/20">
                <p className="text-sm text-gray-400 mb-3">Relevant Coursework:</p>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.3 }}
                      viewport={{ once: true }}
                      className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-sm text-cyan-400"
                    >
                      {course}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
