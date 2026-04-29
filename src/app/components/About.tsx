import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl p-8 border border-cyan-500/20 shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/30 transition-all duration-300"
        >
          <p className="text-lg text-gray-300 leading-relaxed">
            I am a passionate and goal-driven Computer Science Engineering student with a solid foundation in programming, web development, and software engineering principles. I excel in designing and developing efficient, user-focused applications and have a keen interest in exploring emerging technologies. Adaptable and a strong team player, I enjoy collaborating to solve real-world problems using innovation and creative thinking. With a commitment to lifelong learning and technical excellence, I aim to contribute to the tech industry by developing scalable, high-performance solutions that make a meaningful impact.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
