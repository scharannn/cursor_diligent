'use client';

import { motion } from 'framer-motion';
import { Trophy, Lightbulb, Award } from 'lucide-react';

const achievements = [
  {
    icon: Lightbulb,
    title: 'Case Study Analysis',
    count: '20+',
    description: 'Real-world product case studies analyzed',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Award,
    title: 'Event Coordination',
    count: '100%',
    description: 'Zero operational issues - Perfect execution',
    color: 'from-magenta-500 to-pink-500',
  },
  {
    icon: Trophy,
    title: 'AI Initiatives',
    count: '5+',
    description: 'University AI programs & innovation projects',
    color: 'from-green-500 to-emerald-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

// Counter component
function Counter({ target }: { target: string }) {
  const numValue = parseInt(target.replace(/\D/g, '')) || 100;
  const displayValue = target.includes('+') ? target : target.includes('%') ? target : target;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-black gradient-text"
    >
      {displayValue}
    </motion.div>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="relative py-20 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-magenta-500 rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0, 212, 255, 0.2)' }}
                className="glass p-8 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`mb-6 w-16 h-16 rounded-lg bg-gradient-to-br ${achievement.color} p-4 mx-auto`}
                >
                  <IconComponent className="w-full h-full text-white" />
                </motion.div>

                <Counter target={achievement.count} />

                <h3 className="text-xl font-bold text-white mt-4 mb-2">
                  {achievement.title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {achievement.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
