'use client';

import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    company: 'RoaDo',
    position: 'Product Manager Intern',
    period: '2023 - 2024',
    highlights: [
      'Increased workflow efficiency by 50% by redesigning the expense management process from repetitive 6-step entries into a unified single-flow experience.',
      'Reduced manual processing time by 50% through scalable workflow enhancements across invoice management, reporting, and approval systems handling 150+ operational transactions.',
      'Collaborated with engineering, QA, and stakeholders on requirement analysis, solution design, UAT validation, and release coordination.',
      'Improved operational visibility through reporting, document validation, workflow controls, and process optimization.',
    ],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    company: 'Mitto Global',
    position: 'Growth Manager Intern',
    period: '2023 - 2024',
    highlights: [
      'Generated 20+ daily leads and managed 100+ outreach interactions through targeted campaigns and relationship management.',
      'Collaborated across sales, marketing, product, and operations teams to streamline workflows and onboarding experiences.',
      'Designed campaign creatives and Figma prototypes while improving lead tracking through CRM tools.',
      'Contributed to product development by identifying growth opportunities and user pain points.',
    ],
    color: 'from-magenta-500 to-pink-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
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

export function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 flex items-center gap-3">
            <Briefcase className="w-10 h-10 text-cyan-400" />
            <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-magenta-500 rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-8"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="glass p-6 md:p-8 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div>
                  <h3 className={`text-2xl md:text-3xl font-bold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent mb-1`}>
                    {exp.position}
                  </h3>
                  <p className="text-lg text-cyan-300 font-semibold">{exp.company}</p>
                </div>
                <span className="text-sm text-gray-400 mt-2 md:mt-0 whitespace-nowrap">{exp.period}</span>
              </div>

              <ul className="space-y-3">
                {exp.highlights.map((highlight, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-3 text-gray-300 leading-relaxed"
                  >
                    <span className="text-cyan-400 font-bold mt-1">→</span>
                    <span>{highlight}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
