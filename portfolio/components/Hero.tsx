'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';

const metrics = [
  { value: '50%', label: 'Reduced Manual Processing Time' },
  { value: '100+', label: 'Daily Operations Improved' },
  { value: '150+', label: 'Operational Transactions Managed' },
  { value: '20+', label: 'Daily Leads Generated' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        {/* Floating gradients */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-magenta-500/20 to-transparent rounded-full blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-6xl px-6 text-center"
      >
        {/* Main heading */}
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            <span className="block text-foreground mb-2">Sri Sai Charan</span>
            <span className="block gradient-text text-5xl md:text-7xl font-black">Kumar</span>
          </h1>
          <p className="text-xl md:text-2xl text-cyan-400 font-semibold mb-2">
            Product Manager | AI & Product Enthusiast
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Building scalable product experiences through workflow optimization, user-centric thinking, and AI-driven problem solving.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <motion.a
            href="#resume"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 212, 255, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-black font-bold rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-shadow glass"
          >
            <Download className="w-5 h-5" />
            View Resume
          </motion.a>
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 0, 255, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-cyan-500 text-cyan-400 font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-cyan-500/10 transition-colors glass"
          >
            View Projects
            <ArrowRight className="w-5 h-5" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 255, 136, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-green-400 text-green-400 font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-green-400/10 transition-colors glass"
          >
            <Mail className="w-5 h-5" />
            Contact Me
          </motion.a>
        </motion.div>

        {/* Metrics Section */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0, 212, 255, 0.2)' }}
              className="glass p-4 md:p-6 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-colors"
            >
              <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                {metric.value}
              </div>
              <p className="text-xs md:text-sm text-gray-400">{metric.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-cyan-400"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </motion.div>
    </section>
  );
}
