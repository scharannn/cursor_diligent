'use client';

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const highlights = [
  'Product Management Experience & Execution',
  'Cross-functional Collaboration',
  'Requirement Gathering & Analysis',
  'Workflow Optimization & Process Design',
  'User Experience Thinking',
  'AI + Product Integration',
  'First-Principles Problem Solving',
  'Startup Mindset & Agility',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-magenta-500 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-gray-300 leading-relaxed text-lg">
              I&apos;m a passionate Product Manager with a deep interest in AI and product innovation. My journey has been defined by solving complex problems, optimizing workflows, and building user-centric solutions that drive real business impact.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              With experience in process optimization, requirement gathering, and cross-functional collaboration, I believe in using first-principles thinking to solve problems that matter. I&apos;m particularly interested in how AI can enhance product experiences and streamline operations.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              My approach combines analytical rigor with creative problem-solving, always keeping the end user at the center of every decision.
            </p>
          </motion.div>

          {/* Right side - Highlights */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 5 }}
                className="glass p-4 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-colors flex gap-3 items-start"
              >
                <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                <span className="text-sm text-gray-300">{highlight}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
