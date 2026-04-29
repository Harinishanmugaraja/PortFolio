import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="py-8 px-6 bg-black/40 border-t border-cyan-500/20">
      <div className="max-w-6xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-gray-400"
        >
          © 2026 Harini S
        </motion.p>
      </div>
    </footer>
  );
}
