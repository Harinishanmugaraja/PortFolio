import { motion } from 'motion/react';

export default function Achievements() {
  const achievements = [
    { title: "Zoho Creator Hackathon – Final Round", icon: "🏅" },
    { title: "TN IMPACT Hackathon Participant", icon: "💡" },
    { title: "Google Cloud Agentic AI Hackathon Participant", icon: "☁️" }
  ];

  return (
    <section id="achievements" className="py-20 px-6 bg-black/20">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          Achievements
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 shadow-lg hover:shadow-cyan-500/40 hover:-translate-y-2 hover:scale-105 transition-all duration-300 group text-center"
            >
              <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300">
                {achievement.icon}
              </div>
              <p className="text-base text-gray-300 group-hover:text-cyan-400 transition-colors duration-300">
                {achievement.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
